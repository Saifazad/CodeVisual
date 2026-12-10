import { NextRequest, NextResponse } from "next/server";
import { execFile } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

type SupportedLang =
  | "python"
  | "javascript"
  | "typescript"
  | "java"
  | "c"
  | "cpp"
  | "sql"
  | "go"
  | "rust"
  | "php"
  | "ruby";

const MAX_CODE_BYTES = 25_000;
const EXEC_TIMEOUT_MS = 5_000;

const PISTON_LANG_MAP: Record<
  SupportedLang,
  { language: string; version: string }
> = {
  python: { language: "python", version: "3.10.0" },
  javascript: { language: "javascript", version: "18.15.0" },
  typescript: { language: "typescript", version: "5.0.3" },
  java: { language: "java", version: "15.0.2" },
  c: { language: "c", version: "10.2.0" },
  cpp: { language: "c++", version: "10.2.0" },
  sql: { language: "sqlite3", version: "3.36.0" },
  go: { language: "go", version: "1.16.2" },
  rust: { language: "rust", version: "1.68.2" },
  php: { language: "php", version: "8.2.3" },
  ruby: { language: "ruby", version: "3.0.1" },
};

interface RunResult {
  stdout: string;
  stderr: string;
  compileOutput: string;
  exitCode: number;
  runtime: string;
  durationMs: number;
}

async function runCmd(
  cmd: string,
  args: string[],
  cwd: string,
  stdinText = ""
): Promise<{ stdout: string; stderr: string; exitCode: number }> {
  return new Promise((resolve) => {
    const child = execFile(
      cmd,
      args,
      { cwd, timeout: EXEC_TIMEOUT_MS, maxBuffer: 256 * 1024 },
      (err, stdout, stderr) => {
        if (!err) {
          resolve({ stdout, stderr, exitCode: 0 });
          return;
        }
        const errObj = err as NodeJS.ErrnoException & {
          killed?: boolean;
          code?: number | string;
        };
        if (errObj.code === "ENOENT") {
          resolve({
            stdout: "",
            stderr: `'${cmd}' runtime is not installed on this machine. Configure PISTON_API_URL for cloud execution.`,
            exitCode: 127,
          });
          return;
        }
        const timedOut = errObj.killed
          ? "\n(Execution timed out after 5s)"
          : "";
        const exitCode = typeof errObj.code === "number" ? errObj.code : 1;
        resolve({
          stdout,
          stderr: `${stderr || errObj.message}${timedOut}`.trim(),
          exitCode,
        });
      }
    );
    if (child.stdin) {
      child.stdin.write(stdinText);
      child.stdin.end();
    }
  });
}

async function runViaPiston(
  pistonUrl: string,
  language: SupportedLang,
  code: string,
  stdin: string
): Promise<RunResult> {
  const started = Date.now();
  const target = pistonUrl.endsWith("/execute")
    ? pistonUrl
    : `${pistonUrl.replace(/\/$/, "")}/execute`;
  const spec = PISTON_LANG_MAP[language];

  const res = await fetch(target, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      language: spec.language,
      version: spec.version,
      files: [{ content: code }],
      stdin,
    }),
    signal: AbortSignal.timeout(12_000),
  });

  if (!res.ok) {
    throw new Error(`Remote compiler returned HTTP ${res.status}`);
  }

  const data = (await res.json()) as {
    compile?: { stdout?: string; stderr?: string; code?: number };
    run?: { stdout?: string; stderr?: string; code?: number };
  };

  return {
    stdout: data.run?.stdout ?? "",
    stderr: data.run?.stderr ?? "",
    compileOutput: data.compile?.stderr || data.compile?.stdout || "",
    exitCode: data.run?.code ?? data.compile?.code ?? 0,
    runtime: `Piston (${spec.language})`,
    durationMs: Date.now() - started,
  };
}

async function runLocally(
  language: SupportedLang,
  code: string,
  stdin: string
): Promise<RunResult> {
  const started = Date.now();
  const workDir = await mkdtemp(path.join(os.tmpdir(), "codevisual-"));

  try {
    if (language === "python") {
      const file = path.join(workDir, "main.py");
      await writeFile(file, code, "utf8");
      const res = await runCmd("python3", [file], workDir, stdin);
      return {
        ...res,
        compileOutput: "",
        runtime: "Local Python 3",
        durationMs: Date.now() - started,
      };
    }

    if (language === "javascript") {
      const file = path.join(workDir, "main.js");
      await writeFile(file, code, "utf8");
      const res = await runCmd(process.execPath, [file], workDir, stdin);
      return {
        ...res,
        compileOutput: "",
        runtime: `Local Node ${process.version}`,
        durationMs: Date.now() - started,
      };
    }

    if (language === "typescript") {
      const file = path.join(workDir, "main.ts");
      await writeFile(file, code, "utf8");
      const res = await runCmd(
        process.execPath,
        ["--experimental-strip-types", file],
        workDir,
        stdin
      );
      return {
        ...res,
        compileOutput: "",
        runtime: `Node ${process.version} (TS)`,
        durationMs: Date.now() - started,
      };
    }

    if (language === "sql") {
      const res = await runCmd(
        "sqlite3",
        ["-header", "-column", ":memory:"],
        workDir,
        code
      );
      return {
        ...res,
        compileOutput: "",
        runtime: "Local SQLite 3",
        durationMs: Date.now() - started,
      };
    }

    if (language === "php" || language === "ruby") {
      const ext = language === "php" ? "php" : "rb";
      const file = path.join(workDir, `main.${ext}`);
      await writeFile(file, code, "utf8");
      const res = await runCmd(language, [file], workDir, stdin);
      return {
        ...res,
        compileOutput: "",
        runtime: `Local ${language.toUpperCase()}`,
        durationMs: Date.now() - started,
      };
    }

    if (language === "go") {
      const file = path.join(workDir, "main.go");
      await writeFile(file, code, "utf8");
      const res = await runCmd("go", ["run", file], workDir, stdin);
      return {
        ...res,
        compileOutput: "",
        runtime: "Local Go",
        durationMs: Date.now() - started,
      };
    }

    if (language === "rust") {
      const file = path.join(workDir, "main.rs");
      const bin = path.join(workDir, "main");
      await writeFile(file, code, "utf8");
      const comp = await runCmd("rustc", [file, "-o", bin], workDir);
      if (comp.exitCode !== 0) {
        return {
          stdout: "",
          stderr: "",
          compileOutput: comp.stderr || comp.stdout,
          exitCode: comp.exitCode,
          runtime: "Local rustc",
          durationMs: Date.now() - started,
        };
      }
      const res = await runCmd(bin, [], workDir, stdin);
      return {
        ...res,
        compileOutput: "",
        runtime: "Local Rust",
        durationMs: Date.now() - started,
      };
    }

    if (language === "c" || language === "cpp") {
      const isCpp = language === "cpp";
      const srcName = isCpp ? "main.cpp" : "main.c";
      const srcPath = path.join(workDir, srcName);
      const binPath = path.join(workDir, "main");
      await writeFile(srcPath, code, "utf8");

      const compiler = isCpp ? "g++" : "gcc";
      const args = isCpp
        ? [srcPath, "-std=c++17", "-O2", "-o", binPath]
        : [srcPath, "-O2", "-o", binPath];

      const compileRes = await runCmd(compiler, args, workDir);
      if (compileRes.exitCode !== 0) {
        return {
          stdout: "",
          stderr: "",
          compileOutput: compileRes.stderr || compileRes.stdout,
          exitCode: compileRes.exitCode,
          runtime: isCpp ? "Local G++ 17" : "Local GCC",
          durationMs: Date.now() - started,
        };
      }

      const runRes = await runCmd(binPath, [], workDir, stdin);
      return {
        ...runRes,
        compileOutput: "",
        runtime: isCpp ? "Local G++ 17" : "Local GCC",
        durationMs: Date.now() - started,
      };
    }

    // Java
    const classMatch = code.match(/public\s+class\s+([A-Za-z_][A-Za-z0-9_]*)/);
    const className = classMatch ? classMatch[1] : "Main";
    const javaFile = path.join(workDir, `${className}.java`);
    await writeFile(javaFile, code, "utf8");

    const compileRes = await runCmd("javac", [javaFile], workDir);
    if (compileRes.exitCode !== 0) {
      return {
        stdout: "",
        stderr: "",
        compileOutput: compileRes.stderr || compileRes.stdout,
        exitCode: compileRes.exitCode,
        runtime: "Local OpenJDK (javac)",
        durationMs: Date.now() - started,
      };
    }

    const runRes = await runCmd("java", ["-cp", workDir, className], workDir, stdin);
    return {
      ...runRes,
      compileOutput: "",
      runtime: "Local Java",
      durationMs: Date.now() - started,
    };
  } finally {
    await rm(workDir, { recursive: true, force: true });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      language?: string;
      code?: string;
      stdin?: string;
    };

    const language = body.language as SupportedLang | undefined;
    const code = typeof body.code === "string" ? body.code : "";
    const stdin = typeof body.stdin === "string" ? body.stdin : "";

    if (!language || !(language in PISTON_LANG_MAP)) {
      return NextResponse.json(
        { error: "Unsupported language selected." },
        { status: 400 }
      );
    }

    if (!code.trim()) {
      return NextResponse.json(
        { error: "Code cannot be empty." },
        { status: 400 }
      );
    }

    if (Buffer.byteLength(code, "utf8") > MAX_CODE_BYTES) {
      return NextResponse.json(
        { error: "Code exceeds 25KB limit." },
        { status: 413 }
      );
    }

    const pistonUrl = process.env.PISTON_API_URL?.trim();
    if (pistonUrl) {
      const result = await runViaPiston(pistonUrl, language, code, stdin);
      return NextResponse.json(result);
    }

    const allowLocal =
      process.env.NODE_ENV !== "production" ||
      process.env.ENABLE_LOCAL_COMPILER === "true";

    if (!allowLocal) {
      return NextResponse.json(
        {
          error:
            "Remote compiler engine is not configured. Set PISTON_API_URL in environment variables for compiled languages (Python, JS & HTML run in-browser!).",
        },
        { status: 503 }
      );
    }

    const result = await runLocally(language, code, stdin);
    return NextResponse.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Compilation failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
