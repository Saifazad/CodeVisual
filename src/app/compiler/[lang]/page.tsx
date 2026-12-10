import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Terminal } from "lucide-react";
import { OnlineCompilerIDE } from "@/components/compiler/OnlineCompilerIDE";
import {
  COMPILER_LANGUAGES,
  getCompilerSpec,
} from "@/lib/compilerTemplates";

async function CompilerByLangContent({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const spec = COMPILER_LANGUAGES.find((l) => l.id === lang);
  if (!spec) {
    notFound();
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2.5">
          <Terminal className="w-4 h-4 text-emerald-600" />
          <h1 className="text-base sm:text-lg font-bold text-zinc-950 tracking-tight">
            Online {spec.label} Compiler &amp; IDE
          </h1>
        </div>
        <span className="text-[11px] font-mono text-zinc-500">
          {spec.fileName} • {spec.runtimeLabel}
        </span>
      </div>

      <OnlineCompilerIDE initialLang={spec.id} routeBase="/compiler" />
    </div>
  );
}

export default function CompilerLangPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-4">
      <Suspense
        fallback={
          <div className="cv-card p-8 text-sm text-zinc-600">
            Loading compiler workspace...
          </div>
        }
      >
        <CompilerByLangContent params={params} />
      </Suspense>
    </div>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const exists = COMPILER_LANGUAGES.some((l) => l.id === lang);
  if (!exists) return { title: "Compiler Not Found" };

  const spec = getCompilerSpec(lang);
  return {
    title: `Online ${spec.label} Compiler & Editor`,
    description: `Free online ${spec.label} compiler powered by Monaco Editor. Write, run (${spec.runtimeLabel}), download, and share ${spec.fileName} snippets instantly.`,
  };
}

export function generateStaticParams() {
  return COMPILER_LANGUAGES.map((l) => ({ lang: l.id }));
}
