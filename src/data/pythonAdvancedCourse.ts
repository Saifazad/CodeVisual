import type { ModuleItem } from "@/data/types";

export const PYTHON_ADVANCED_MODULES: ModuleItem[] = [
  {
    id: "py-files-exceptions",
    title: "Module 5: Exception Handling, File I/O, `os` & `pathlib`",
    description:
      "Handle built-in & custom exceptions safely, read/write files with `with`, and manage paths with `pathlib`.",
    status: "upcoming",
    lessons: [
      {
        slug: "python-exceptions-custom-errors",
        title: "Exception Handling & Custom Domain Errors",
        readTime: "6 min",
        difficulty: "Intermediate",
        type: "Interactive",
        summary:
          "Never write bare `except:`—catch specific exceptions, use `else`/`finally`, and raise meaningful domain errors with `from err`.",
        keyTakeaways: [
          "Catch specific exceptions (`ValueError`, `KeyError`), never bare `except: pass`.",
          "`else` runs ONLY if `try` succeeded; `finally` runs ALWAYS.",
          "Subclass `Exception` for domain errors and chain with `raise ... from err`.",
        ],
        explain: {
          en: {
            definition:
              "Exception handling (`try`/`except`/`else`/`finally`) intercepts runtime failures cleanly and lets code raise typed errors with chained root causes (`raise ... from err`).",
            whyCreated:
              "Before structured exceptions, C programs returned cryptic `-1` error codes that callers easily ignored—exceptions ensure failures propagate loudly unless explicitly handled.",
            summary:
              "Swallowing every error with `except: pass` hides real bugs; catching specific exceptions and raising clear domain errors keeps apps debuggable.",
            humanGuide: [
              "Keep `try` tiny and catch only the exact exception you expect (`except ValueError as err:`). Put success-only code in `else:` and cleanup in `finally:`.",
              "Create custom domain errors like `class InsufficientFundsError(Exception): pass` and preserve original tracebacks with `raise ... from err` so production logs never lose the root cause.",
            ],
            lineByLine: [
              { code: `class InsufficientFundsError(Exception):`, meaning: "Defines a clear domain-specific exception your API handlers can catch cleanly." },
              { code: `except ValueError as err:`, meaning: "Catches ONLY numeric parse errors (never silences bugs like `NameError`)." },
              { code: `raise ValueError(...) from err`, meaning: "Chains the original exception so logs preserve the full stack trace." },
            ],
            productionUseCase: {
              title: "Payment APIs & HTTP Error Mapping",
              scenario: "FastAPI/Django backends map domain exceptions (`InsufficientFundsError -> 402`, `RecordNotFoundError -> 404`) in global exception handlers so business logic stays clean.",
              snippet: `@app.exception_handler(InsufficientFundsError)\ndef handle_funds(req, exc):\n    return JSONResponse(status_code=402, content={"error": str(exc)})`,
            },
            commonMistakes: [
              {
                wrong: `try:\n    charge_card()\nexcept:\n    pass`,
                right: `try:\n    charge_card()\nexcept GatewayTimeoutError as err:\n    logger.error("Retryable: %s", err)`,
                why: "Bare `except: pass` hides syntax/typo bugs and silently corrupts financial workflows!",
              },
            ],
            miniTask: "Try calling `withdraw(500, 'abc')` inside a `try/except ValueError` block and print the chained error.",
            keyTakeaways: [
              "Never silence bugs with bare `except:`.",
              "Use `else` for success-path code and `finally` for cleanup.",
              "Chain custom errors with `raise CustomError(...) from err`.",
            ],
          },
          hinglish: {
            definition:
              "Exception handling (`try`/`except`/`else`/`finally`) runtime errors ko safely catch karta hai aur custom typed errors (`raise ... from err`) se asli root cause preserve karta hai.",
            whyCreated:
              "C jaisi purani languages mein error ke liye `-1` return hota tha jo aksar ignore ho jata tha—exceptions isliye bane taaki galati chhupe nahi aur server clean crash-safe recovery kar sake.",
            summary:
              "Bare `except: pass` errors chhupata hai—hamesha specific exceptions pakdo aur clear custom domain errors raise karo.",
            humanGuide: [
              "`try` chhota rakho aur sirf specific exception (`except ValueError as err:`) pakdo. `else` tab chalta hai jab `try` bina error pass ho, aur `finally` har haal mein chalta hai.",
              "Custom error class (`class InsufficientFundsError(Exception):`) banao aur root cause traceback bachane ke liye `raise ... from err` lagao.",
            ],
            lineByLine: [
              { code: `class InsufficientFundsError(Exception):`, meaning: "Business rule ke liye apni custom exception class banata hai." },
              { code: `except ValueError as err:`, meaning: "Sirf number parsing error pakadta hai (typos ya bugs ko chhupata nahi)." },
              { code: `raise ValueError(...) from err`, meaning: "Purane error ka traceback jode rakhta hai taaki debugging aasan ho." },
            ],
            productionUseCase: {
              title: "Payment APIs & HTTP Status Mapping",
              scenario: "FastAPI/Django mein custom domain exceptions ko global handlers mein HTTP status (`InsufficientFundsError -> 402`, `NotFound -> 404`) mein map kiya jata hai.",
              snippet: `@app.exception_handler(InsufficientFundsError)\ndef handle_funds(req, exc):\n    return JSONResponse(status_code=402, content={"error": str(exc)})`,
            },
            commonMistakes: [
              {
                wrong: `try:\n    charge_card()\nexcept:\n    pass`,
                right: `try:\n    charge_card()\nexcept GatewayTimeoutError as err:\n    logger.error("Retryable: %s", err)`,
                why: "Bare `except: pass` se spelling mistakes aur critical payment failures chhup jate hain!",
              },
            ],
            miniTask: "`withdraw(500, 'abc')` call karke `ValueError` catch aur print karne ka code try karo.",
            keyTakeaways: [
              "Bare `except:` kabhi mat likho.",
              "`else` success par aur `finally` hamesha chalta hai.",
              "`raise ... from err` se root cause traceback safe rehta hai.",
            ],
          },
        },
        codeExample: `class InsufficientFundsError(Exception):\n    pass\n\ndef withdraw(balance, raw_amount):\n    try:\n        amount = int(raw_amount)\n    except ValueError as err:\n        raise ValueError("Invalid numeric amount") from err\n    if amount > balance:\n        raise InsufficientFundsError(f"Need {amount}, have {balance}")\n    return balance - amount\n\ntry:\n    print("Left:", withdraw(500, "200"))\n    withdraw(500, "900")\nexcept InsufficientFundsError as err:\n    print("Blocked safely:", err)`,
        quiz: {
          prompt: "Quick Check: When does `else` run in try/except/else/finally?",
          code: `try:\n    x = int("42")\nexcept ValueError:\n    print("bad")\nelse:\n    print("ok")\nfinally:\n    print("done")`,
          options: [
            { id: "a", label: "Only `done`" },
            { id: "b", label: "`bad` then `done`" },
            { id: "c", label: "`ok` then `done`" },
            { id: "d", label: "Only `ok`" },
          ],
          correctId: "c",
          explanationCorrect:
            "`int('42')` succeeds, so `else` prints `ok` and `finally` prints `done`.",
          explanationWrong:
            "`else` runs on success (`ok`), followed by `finally` (`done`).",
          explanationCorrectHinglish:
            "Bilkul sahi! `try` bina error pass hone par `ok` phir `done` print hoga.",
          explanationWrongHinglish:
            "`try` successful ho to `else` (`ok`) chalta hai, aur `finally` (`done`) hamesha chalta hai!",
        },
      },
      {
        slug: "python-context-managers-files",
        title: "File Handling (`with` Statement) & Context Managers",
        readTime: "5 min",
        difficulty: "Intermediate",
        type: "Interactive",
        summary:
          "Read and write files safely with `with open(..., encoding='utf-8')`, and build custom cleanup blocks with `@contextmanager`.",
        keyTakeaways: [
          "`with` automatically runs cleanup (`__exit__`) even if an error crashes the block.",
          "File modes: `'r'` read, `'w'` overwrite, `'a'` append, `'rb'` binary.",
          "Always specify `encoding='utf-8'` on text files.",
        ],
        explain: {
          en: {
            definition:
              "A Context Manager (`with` / `@contextmanager`) guarantees deterministic setup and cleanup (`__exit__`) around a block even if an exception occurs.",
            whyCreated:
              "Developers frequently forgot `file.close()` or skipped cleanup when errors threw halfway, exhausting OS file handles and database connection pools—`with` makes cleanup automatic.",
            summary:
              "Never rely on remembering `.close()`—the `with` statement guarantees files and connections close even if an exception occurs halfway.",
            humanGuide: [
              "`with open('notes.txt', 'r', encoding='utf-8') as f:` closes `f` automatically when the block ends. For custom resources, `@contextlib.contextmanager` lets you write setup before `yield` and guaranteed cleanup inside `finally:`.",
            ],
            lineByLine: [
              { code: "@contextmanager", meaning: "Turns a generator function with one `yield` into a `with`-compatible resource wrapper." },
              { code: "buf = io.StringIO()", meaning: "Setup step: opens an in-memory text buffer." },
              { code: "try: yield buf", meaning: "Hands `buf` to the caller's `with ... as b:` body." },
              { code: "finally: buf.close()", meaning: "Guaranteed cleanup that executes even if an exception occurs inside `with`." },
            ],
            productionUseCase: {
              title: "Database Connections, Distributed Locks & File Cleanup",
              scenario:
                "If an API crashes mid-request and forgets to release a PostgreSQL connection or Redis lock, your pool exhausts in seconds and takes down production! Context managers (`with conn.cursor():`, `with lock:`) guarantee release in `finally:`.",
              snippet: `with engine.begin() as conn:\n    conn.execute(stmt)  # commits on exit, rolls back on exception`,
            },
            commonMistakes: [
              {
                wrong: "f = open('big.log'); data = f.read(); f.close()  # skipped if line 2 crashes!",
                right: "with open('big.log', encoding='utf-8') as f:\n    for line in f: process(line)",
                why: "Calling `.close()` manually leaks file descriptors on exceptions, and `.read()` loads the entire file into RAM.",
              },
            ],
            miniTask:
              "Raise a `ValueError` inside the `with managed_buffer(...)` block inside a `try/except` and verify `Closed report safely` still prints!",
            keyTakeaways: [
              "`with` = automatic `try ... finally: close()`.",
              "Stream big files line-by-line (`for line in f:`) instead of `f.read()`.",
              "Pass `encoding='utf-8'` for cross-platform safety.",
            ],
          },
          hinglish: {
            definition:
              "Context Manager (`with` / `@contextmanager`) ek resource wrapper hai jo code block khatam hote hi (error aane par bhi) `__exit__` cleanup guarantee se chalata hai.",
            whyCreated:
              "Error beech mein aane par manual `f.close()` ya `conn.close()` skip ho jata tha aur DB/OS resources leak hote the—is leak ko hamesha ke liye khatam karne ke liye `with` bana.",
            summary:
              "`.close()` yaad rakhne ki zaroorat nahi—`with` block guarantee deta hai ki error aane par bhi file pakka close hogi.",
            humanGuide: [
              "`with open('notes.txt', 'r', encoding='utf-8') as f:` block khatam hote hi file khud close kar deta hai. Badi files ko `for line in f:` se line-by-line padho taaki RAM full na ho.",
            ],
            lineByLine: [
              { code: "@contextmanager", meaning: "`yield` wale function ko `with` statement ke liye context manager banata hai." },
              { code: "buf = io.StringIO()", meaning: "Setup phase: memory buffer open kiya." },
              { code: "try: yield buf", meaning: "Caller ke `with ... as b:` block ko buffer diya." },
              { code: "finally: buf.close()", meaning: "Error aane par bhi pakka cleanup chalaya." },
            ],
            productionUseCase: {
              title: "DB Connections & Redis Locks Leak Hone Se Bachana",
              scenario:
                "Agar request beech mein crash ho aur PostgreSQL connection close na ho, to pool full hokar poori site down ho sakti hai! Isliye production mein `with db.session():` ya `with redis.lock():` hamesha use hota hai.",
              snippet: `with engine.begin() as conn:\n    conn.execute(stmt)  # success par commit, error par rollback`,
            },
            commonMistakes: [
              {
                wrong: "f = open('big.log'); f.read(); f.close()  # error aane par close nahi hoga!",
                right: "with open('big.log', encoding='utf-8') as f:\n    for line in f: process(line)",
                why: "Exception par manual `.close()` skip ho jata hai aur `.read()` poori file RAM mein bhar deta hai.",
              },
            ],
            miniTask:
              "`with managed_buffer('report') as b:` ke andar `try/except` lagakar error raise karo aur dekho `Closed report safely` phir bhi print hota hai!",
            keyTakeaways: [
              "`with` har haal mein resource close karta hai.",
              "Badi files ke liye `for line in f:` use karo.",
              "`encoding='utf-8'` likhna best practice hai.",
            ],
          },
        },
        codeExample: `from contextlib import contextmanager\nimport io\n\n@contextmanager\ndef managed_buffer(label):\n    buf = io.StringIO()\n    print(f"Opened {label}")\n    try:\n        yield buf\n    finally:\n        buf.close()\n        print(f"Closed {label} safely")\n\nwith managed_buffer("report") as b:\n    b.write("status=OK\\n")\n    print("Content:", b.getvalue().strip())`,
        quiz: {
          prompt: "Quick Check: What happens if an error is raised inside `with`?",
          code: `with open_resource() as res:\n    raise RuntimeError("boom")`,
          options: [
            { id: "a", label: "Cleanup (__exit__) is skipped" },
            {
              id: "b",
              label: "Cleanup (__exit__) STILL runs before error propagates",
            },
            { id: "c", label: "with silently swallows the RuntimeError" },
            { id: "d", label: "Python hangs indefinitely" },
          ],
          correctId: "b",
          explanationCorrect:
            "Python guarantees `__exit__` runs even on exceptions, then re-raises the error.",
          explanationWrong:
            "`__exit__` always runs for cleanup before the exception bubbles up.",
          explanationCorrectHinglish:
            "Bilkul sahi! Error aane par bhi `__exit__` (cleanup) zaroor chalta hai.",
          explanationWrongHinglish:
            "`with` ka main fayda hi yahi hai ki error par bhi cleanup chalta hai!",
        },
      },
      {
        slug: "python-os-pathlib-directories",
        title: "`os`, `pathlib.Path` & Directory Management",
        readTime: "5 min",
        difficulty: "Intermediate",
        type: "Interactive",
        summary:
          "Stop joining file paths with string `+` or `'/'`—use modern `pathlib.Path` for cross-platform paths, globbing, and directory trees.",
        keyTakeaways: [
          "`Path('data') / 'users' / 'report.csv'` works cleanly on macOS, Linux, and Windows.",
          "`.mkdir(parents=True, exist_ok=True)` safely creates nested folders without crashing if they exist.",
          "Use `.glob('**/*.py')` to recursively find matching files in one line.",
        ],
        explain: {
          en: {
            definition:
              "`pathlib.Path` is Python's object-oriented filesystem path abstraction using `/` composition, paired with `os.environ` for container environment configuration.",
            whyCreated:
              "Hardcoding `'logs/app.log'` or Windows `'\\\\'` backslashes broke cross-platform scripts and led to fragile string parsing—`pathlib.Path` unifies paths cleanly across Linux, macOS, and Windows.",
            summary:
              "Modern Python replaces clunky `os.path.join(...)` strings with object-oriented `pathlib.Path`—making path building, checking, and file reading effortless.",
            humanGuide: [
              "Older scripts used `os.path.join(base, 'logs', 'app.log')` and `os.path.exists(...)`. In modern Python (3.4+), `pathlib.Path` uses `/` right between path objects: `log_file = Path('logs') / 'app.log'`.",
              "`Path` objects have helpful methods built right in: `.exists()`, `.is_file()`, `.suffix`, `.stem`, `.read_text()`, `.write_text()`, and `.mkdir(parents=True, exist_ok=True)`!",
              "Still keep `os.environ.get('PORT', '8000')` in mind for reading environment variables in production containers.",
            ],
            lineByLine: [
              { code: 'p = Path("projects") / "codevisual" / "app.py"', meaning: "Safely joins path segments with `/` across Windows (`\\`) and macOS/Linux (`/`)." },
              { code: "p.name, p.stem, p.suffix", meaning: "Extracts filename (`app.py`), base name (`app`), and extension (`.py`) cleanly." },
              { code: "p.parent", meaning: "Returns the parent directory object (`projects/codevisual`)." },
              { code: 'os.environ.get("PORT", "3000")', meaning: "Reads the `PORT` environment variable with a safe fallback without raising `KeyError`." },
            ],
            productionUseCase: {
              title: "Docker Configs, Upload Folders & Cross-Platform CLI Tools",
              scenario:
                "Web servers save uploaded user avatars/PDFs using `Path('/uploads') / user_id / 'invoice.pdf'` with `.mkdir(parents=True, exist_ok=True)` and read secrets (`DATABASE_URL`, `STRIPE_KEY`) via `os.environ`.",
              snippet: `out_dir = Path("exports") / "2026"\nout_dir.mkdir(parents=True, exist_ok=True)`,
            },
            commonMistakes: [
              {
                wrong: "path = base + '/' + folder + '/' + name  # breaks on Windows or double slashes!",
                right: "path = Path(base) / folder / name",
                why: "Hardcoded `/` or string `+` fails across OS path conventions; `pathlib.Path` handles separators automatically.",
              },
            ],
            miniTask:
              "Try `p.with_suffix('.json')` to swap `.py` for `.json` in one method call!",
            keyTakeaways: [
              "Use `pathlib.Path` instead of raw string concatenation or `os.path`.",
              "Use `mkdir(parents=True, exist_ok=True)` for idempotent folder creation.",
              "Read config secrets safely via `os.environ.get(...)`.",
            ],
          },
          hinglish: {
            definition:
              "`pathlib.Path` OS-independent file/folder paths handle karne ki object-oriented class hai, aur `os.environ` production secrets/env vars padhne ka interface hai.",
            whyCreated:
              "Windows mein `\\` aur Mac/Linux mein `/` hone se string `+` paths toot jate the—`pathlib.Path` isliye bana taaki ek hi path code har OS par bina error chale.",
            summary:
              "File paths ko string `+` se jodna chhodo—modern `pathlib.Path` se Windows, Mac aur Linux har jagah paths cleanly handle hote hain.",
            humanGuide: [
              "Purani scripts mein `os.path.join(...)` likhna padta tha. Modern Python mein `Path('logs') / '2026' / 'app.log'` seedha `/` operator se path jod deta hai!",
              "`Path` par `.exists()`, `.suffix` (extension), `.stem` (file name), `.read_text()`, aur `.mkdir(parents=True, exist_ok=True)` sab built-in milta hai.",
              "Aur production mein env variables (`DATABASE_URL`, `PORT`) padhne ke liye `os.environ.get('PORT', '8000')` use karte hain.",
            ],
            lineByLine: [
              { code: 'p = Path("projects") / "codevisual" / "app.py"', meaning: "Windows aur Linux/Mac sab par sahi path separator lagakar path banaya." },
              { code: "p.name, p.stem, p.suffix", meaning: "Seedha filename (`app.py`), naam (`app`), aur extension (`.py`) nikala." },
              { code: "p.parent", meaning: "Upar wala folder path (`projects/codevisual`) mila." },
              { code: 'os.environ.get("PORT", "3000")', meaning: "Environment variable na hone par crash ki jagah `'3000'` default liya." },
            ],
            productionUseCase: {
              title: "User Uploads & Container Env Configs",
              scenario:
                "Backend APIs PDF invoices ya user avatars save karne ke liye `Path('uploads') / user_id` + `.mkdir(parents=True, exist_ok=True)` aur production API keys ke liye `os.environ.get(...)` use karti hain.",
              snippet: `out_dir = Path("exports") / "2026"\nout_dir.mkdir(parents=True, exist_ok=True)`,
            },
            commonMistakes: [
              {
                wrong: "path = folder + '/' + file  # OS ke hisaab se toot sakta hai",
                right: "path = Path(folder) / file",
                why: "String concatenation `/` vs `\\` bugs laati hai; `Path` cross-platform safe hai.",
              },
            ],
            miniTask:
              "`print(p.with_suffix('.json'))` add karke extension badal kar dekho.",
            keyTakeaways: [
              "Paths ke liye `pathlib.Path` sabse clean aur safe tarika hai.",
              "`mkdir(parents=True, exist_ok=True)` folder pehle se hone par error nahi deta.",
              "Env config ke liye `os.environ.get()` use karo.",
            ],
          },
        },
        codeExample: `from pathlib import Path\nimport os\n\np = Path("projects") / "codevisual" / "app.py"\nprint("Full path:", p)\nprint("File name:", p.name, "| Stem:", p.stem, "| Ext:", p.suffix)\nprint("Parent:", p.parent)\nprint("Env PORT default:", os.environ.get("PORT", "3000"))`,
        quiz: {
          prompt: "Quick Check: Safe nested directory creation in `pathlib`",
          code: `from pathlib import Path\nPath("a/b/c").mkdir(parents=True, exist_ok=True)`,
          options: [
            { id: "a", label: "Raises FileExistsError if `a/b/c` already exists" },
            {
              id: "b",
              label: "Creates missing parent folders and succeeds even if it already exists",
            },
            { id: "c", label: "Deletes existing files inside `c`" },
            { id: "d", label: "Only works on Linux" },
          ],
          correctId: "b",
          explanationCorrect:
            "`parents=True` creates any missing parent folders (`a`, `a/b`), and `exist_ok=True` avoids crashing if `a/b/c` already exists.",
          explanationWrong:
            "`parents=True, exist_ok=True` makes directory creation safe and idempotent on all OSes.",
          explanationCorrectHinglish:
            "Bilkul sahi! `parents=True` missing folders banata hai aur `exist_ok=True` pehle se hone par crash hone se bachata hai.",
          explanationWrongHinglish:
            "`parents=True, exist_ok=True` se missing folders ban jate hain aur folder already ho to bhi error nahi aata!",
        },
      },
    ],
  },
  {
    id: "py-databases",
    title: "Module 6: Database Handling (SQLite, MySQL, SQLAlchemy & MongoDB)",
    description:
      "Connect Python apps to relational & NoSQL databases safely without SQL injection.",
    status: "upcoming",
    lessons: [
      {
        slug: "python-sqlite-mysql-queries",
        title: "SQLite & MySQL Integration (Parameterized Queries)",
        readTime: "6 min",
        difficulty: "Intermediate",
        type: "Interactive",
        previewOnly: true,
        expectedOutput: `Inserted user: Aarav\nFetched rows: [(1, 'Aarav', 'pro')]`,
        summary:
          "Connect Python to SQLite/MySQL databases, manage transactions with `with conn:`, and prevent SQL Injection using parameterized `?` / `%s` queries.",
        keyTakeaways: [
          "NEVER format user input into SQL with f-strings (`f'... WHERE name = {u}'`)—that causes SQL Injection!",
          "Always pass parameters separately: `cursor.execute('SELECT * FROM users WHERE id = %s', (user_id,))`.",
          "SQLite (`sqlite3`) is built into Python for local apps/tests; MySQL uses `mysql-connector-python` or `PyMySQL`.",
        ],
        explain: {
          en: {
            definition:
              "Database connectors (`sqlite3`, `PyMySQL`) execute SQL queries from Python over connections/cursors while binding user inputs via safe parameter placeholders (`?` / `%s`).",
            whyCreated:
              "Concatenating strings into SQL caused catastrophic SQL Injection breaches worldwide; parameterized cursor execution separates SQL structure from untrusted user data.",
            summary:
              "Connecting Python to SQLite or MySQL takes just a connection + cursor—and using parameterized placeholders (`?` or `%s`) keeps your app 100% safe from SQL Injection.",
            humanGuide: [
              "Think of `sqlite3` as a zero-setup single-file database built right into Python, while MySQL (`mysql-connector-python`) runs as a dedicated server for multi-user production backends.",
              "The #1 security rule when running SQL from Python: NEVER write `f\"SELECT * FROM users WHERE email = '{email}'\"`! An attacker typing `' OR '1'='1` can dump or wipe your database. Instead pass parameters as a tuple (`(email,)`), so the DB driver safely escapes everything.",
              "Wrap writes in `with conn:` so Python commits on success and rolls back automatically if an error happens halfway.",
            ],
            lineByLine: [
              { code: 'with sqlite3.connect(":memory:") as conn:', meaning: "Opens an in-memory SQLite DB with auto-commit/rollback transaction handling." },
              { code: "cur = conn.cursor()", meaning: "Creates a cursor object used to execute queries and fetch rows." },
              { code: 'cur.execute("INSERT INTO users (name, plan) VALUES (?, ?)", ("Aarav", "pro"))', meaning: "Binds values safely via `?` placeholders, blocking SQL Injection completely." },
              { code: '.fetchall()', meaning: "Retrieves all matching rows as a list of Python tuples." },
            ],
            productionUseCase: {
              title: "Auth Login Queries & Safe Reporting Scripts",
              scenario:
                "Every login endpoint (`WHERE email = %s`) and webhook worker MUST parameterize inputs so an attacker cannot inject `'; DROP TABLE users; --` through a signup form, and wraps multi-step inserts inside transactions.",
              snippet: `cur.execute("SELECT id, hash FROM users WHERE email = %s", (email,))`,
            },
            commonMistakes: [
              {
                wrong: `cur.execute(f"SELECT * FROM users WHERE name = '{name}'")  # SQL Injection!`,
                right: `cur.execute("SELECT * FROM users WHERE name = ?", (name,))`,
                why: "String interpolation mixes untrusted user data directly into SQL syntax instead of binding values safely.",
              },
            ],
            miniTask:
              "Try `cur.executemany('INSERT INTO users (name, plan) VALUES (?, ?)', [('Meera', 'pro'), ('Kabir', 'free')])` on this snippet inside `/compiler/python`!",
            keyTakeaways: [
              "Always use parameterized placeholders (`?` in SQLite, `%s` in MySQL).",
              "Close cursors/connections or use `with` context managers.",
              "Remember single-element tuples in Python need a trailing comma: `(user_id,)`.",
            ],
          },
          hinglish: {
            definition:
              "Python DB drivers (`sqlite3`, `mysql-connector`) Python aur SQL databases ko jodte hain, jahan `?`/`%s` placeholders input ko safely bind karte hain.",
            whyCreated:
              "F-strings se SQL queries jodne par hackers `' OR '1'='1` se database uda dete the—SQL Injection rokne aur transactions safely commit/rollback karne ke liye parameterized drivers bane.",
            summary:
              "Python ko SQLite ya MySQL se jodna super easy hai—bas yaad rakho f-string se SQL mat banao, hamesha parameterized queries (`?` / `%s`) use karo taaki SQL Injection na ho!",
            humanGuide: [
              "`sqlite3` Python ke andar built-in aata hai (local apps aur tests ke liye mast), jabki production multi-user backends ke liye MySQL (`mysql-connector-python`) use hota hai.",
              "Sabse bada security rule: kabhi `f\"SELECT * FROM users WHERE email = '{email}'\"` mat likho! Hacker `' OR '1'='1` daal kar poora database uda sakta hai. Hamesha values alag tuple mein bhejo: `cursor.execute('... WHERE email = %s', (email,))`.",
              "Transactions ke liye `with conn:` use karo—success par commit aur error par automatic rollback ho jata hai!",
            ],
            lineByLine: [
              { code: 'with sqlite3.connect(":memory:") as conn:', meaning: "In-memory SQLite DB khola with automatic transaction commit/rollback." },
              { code: "cur = conn.cursor()", meaning: "SQL queries chalane aur rows laane ke liye cursor banaya." },
              { code: 'cur.execute("INSERT INTO users (name, plan) VALUES (?, ?)", ("Aarav", "pro"))', meaning: "`?` placeholders mein tuple safely bind hua—SQL Injection impossible!" },
              { code: ".fetchall()", meaning: "Match hone wali saari rows tuples ki list mein nikali." },
            ],
            productionUseCase: {
              title: "Secure Login Queries & Financial Audit Writes",
              scenario:
                "Har production login aur checkout service parameterized queries (`%s` ya `?`) use karti hai taaki hacker form field se DB hack na kar sake, aur `with conn:` adhoore inserts ko rollback rakhta hai.",
              snippet: `cur.execute("SELECT id, hash FROM users WHERE email = %s", (email,))`,
            },
            commonMistakes: [
              {
                wrong: `cur.execute(f"SELECT * FROM users WHERE name = '{name}'")  # SQL Injection khatra!`,
                right: `cur.execute("SELECT * FROM users WHERE name = ?", (name,))`,
                why: "F-string user input ko seedha SQL command bana deti hai—parameter tuple safe hota hai.",
              },
            ],
            miniTask:
              "Is `sqlite3` code ko `/compiler/python` mein chalakar ek aur user insert karke query karo!",
            keyTakeaways: [
              "SQL Injection se bachne ke liye hamesha parameterized queries (`?` / `%s`) use karo.",
              "Single value tuple mein comma zaroor lagao: `(user_id,)`.",
              "Local DB ke liye `sqlite3`, production server ke liye MySQL/Postgres.",
            ],
          },
        },
        codeExample: `import sqlite3\n\nwith sqlite3.connect(":memory:") as conn:\n    cur = conn.cursor()\n    cur.execute("CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, plan TEXT)")\n    # Safe parameterized insert (NO f-strings!)\n    cur.execute("INSERT INTO users (name, plan) VALUES (?, ?)", ("Aarav", "pro"))\n    rows = cur.execute("SELECT id, name, plan FROM users WHERE plan = ?", ("pro",)).fetchall()\n    print("Inserted user: Aarav")\n    print("Fetched rows:", rows)`,
        quiz: {
          prompt: "Quick Check: Preventing SQL Injection in Python",
          code: `# How should you pass user-provided \`email\` to cursor.execute?`,
          options: [
            {
              id: "a",
              label: `cur.execute(f"SELECT * FROM users WHERE email = '{email}'")`,
            },
            {
              id: "b",
              label: `cur.execute("SELECT * FROM users WHERE email = %s", (email,))`,
            },
            {
              id: "c",
              label: `cur.execute("SELECT * FROM users WHERE email = " + email)`,
            },
            { id: "d", label: `cur.execute("SELECT * FROM users WHERE email = email")` },
          ],
          correctId: "b",
          explanationCorrect:
            "Passing `(email,)` as a parameter tuple lets the DB driver escape/bind the value safely, blocking SQL Injection.",
          explanationWrong:
            "F-strings or `+` string concatenation allow attackers to inject raw SQL! Always pass parameters separately.",
          explanationCorrectHinglish:
            "Bilkul sahi! `(email,)` parameter tuple dene se DB driver input ko safely bind karta hai aur SQL Injection block ho jata hai.",
          explanationWrongHinglish:
            "F-string ya `+` se SQL jodne par SQL Injection ho jata hai—hamesha `%s` ya `?` ke saath `(email,)` tuple pass karo!",
        },
      },
      {
        slug: "python-sqlalchemy-orm",
        title: "SQLAlchemy ORM Models & Sessions",
        readTime: "6 min",
        difficulty: "Intermediate",
        type: "Interactive",
        previewOnly: true,
        expectedOutput: `User(id=1, name='Meera', email='meera@dev.in')`,
        summary:
          "Map Python classes directly to database tables using SQLAlchemy 2.0 ORM, typed `Mapped` columns, and session queries.",
        keyTakeaways: [
          "An ORM lets you work with Python objects (`User(...)`) instead of writing repetitive raw SQL strings.",
          "SQLAlchemy supports SQLite, PostgreSQL, and MySQL with the exact same Python models.",
          "Watch out for the N+1 query problem—use `selectinload()` when loading relationships.",
        ],
        explain: {
          en: {
            definition:
              "An ORM (Object-Relational Mapper) like SQLAlchemy maps SQL tables and columns to typed Python classes (`Base`, `Mapped[T]`) managed through `Session` units of work.",
            whyCreated:
              "Maintaining hundreds of fragile raw SQL strings and positional row tuples (`row[7]`) slows teams down and locks code to one SQL dialect; an ORM adds type safety and DB portability.",
            summary:
              "SQLAlchemy is Python's industry-standard ORM—letting you define tables as Python classes and switch between SQLite, MySQL, and PostgreSQL without rewriting queries.",
            humanGuide: [
              "Writing raw `INSERT` and `SELECT` tuples works for 2 tables, but in a real app with 30 tables, mapping tuples by index (`row[3]`) becomes error-prone fast.",
              "With SQLAlchemy 2.0, you declare a `class User(Base):` with typed columns (`Mapped[str]`), add objects to a `Session`, and query cleanly with `session.scalars(select(User).where(User.name == 'Meera'))`.",
              "Pro tip: when loading `user.orders` in a loop, use `selectinload(User.orders)` to avoid firing 100 separate SQL queries (the famous N+1 query bottleneck)!",
            ],
            lineByLine: [
              { code: "class User(Base):", meaning: "Maps this Python class directly to the SQL `users` table." },
              { code: 'email: Mapped[str] = mapped_column(String(120), unique=True)', meaning: "Defines a typed `VARCHAR(120)` column with a DB `UNIQUE` constraint." },
              { code: 'engine = create_engine("sqlite:///:memory:")', meaning: "Connects once via URL—swap to PostgreSQL/MySQL just by changing the URL string." },
              { code: "session.scalar(select(User).where(...))", meaning: "Runs a typed SQL `SELECT` and returns a clean `User` object." },
            ],
            productionUseCase: {
              title: "FastAPI Backends & Alembic Schema Migrations",
              scenario:
                "Most FastAPI microservices define tables with SQLAlchemy 2.0 `Mapped` models paired with Alembic migrations—giving IDE autocomplete, type safety (`mypy`), and connection pooling (`pool_size=20`) in production.",
              snippet: `stmt = select(User).options(selectinload(User.orders)).where(User.is_active == True)`,
            },
            commonMistakes: [
              {
                wrong: "Querying `for u in users: print(u.orders)` without eager loading",
                right: "Add `.options(selectinload(User.orders))` to the `select(User)` statement",
                why: "Lazy loading inside a loop executes 1 + N database round-trips, slowing API responses drastically.",
              },
            ],
            miniTask:
              "Trace what happens if you insert a second `User` with the same `email='meera@dev.in'` (`IntegrityError` due to `unique=True`).",
            keyTakeaways: [
              "ORM models keep DB schemas typed and clean in Python.",
              "Always close sessions (`with Session(engine) as session:`).",
              "Use `selectinload` / `joinedload` to prevent N+1 queries.",
            ],
          },
          hinglish: {
            definition:
              "SQLAlchemy ORM SQL tables ko seedha Python classes aur typed attributes se map karta hai, aur `Session` objects se database read/write handle karta hai.",
            whyCreated:
              "30+ tables wale apps mein raw SQL tuples (`row[7]`) manage karna aur SQLite se Postgres shift karna mushkil tha—ORM typed models aur database portability ke liye bana.",
            summary:
              "SQLAlchemy Python ka sabse popular ORM hai—jisme aap Python classes banakar SQLite, MySQL ya Postgres se bina raw tuple indexing ke baat kar sakte ho.",
            humanGuide: [
              "2-3 tables tak raw SQL theek lagti hai, lekin 30 tables wale backend mein `row[4]` index yaad rakhna mushkil ho jata hai!",
              "SQLAlchemy 2.0 mein aap `class User(Base):` banate ho aur `session.scalars(select(User))` se seedhe Python objects paa lete ho—chahe peeche SQLite ho ya MySQL.",
              "Production tip: loop mein `user.orders` load karte waqt `selectinload` lagao taaki 1 query ki jagah 100 queries (N+1 problem) na chalein!",
            ],
            lineByLine: [
              { code: "class User(Base):", meaning: "Python class ko database ki `users` table se map karta hai." },
              { code: 'email: Mapped[str] = mapped_column(String(120), unique=True)', meaning: "Typed email column with `UNIQUE` constraint." },
              { code: 'engine = create_engine("sqlite:///:memory:")', meaning: "Connection engine—sirf URL badalkar PostgreSQL/MySQL par switch kar sakte ho." },
              { code: "session.scalar(select(User).where(...))", meaning: "Clean query chala kar seedha `User` object wapas milta hai." },
            ],
            productionUseCase: {
              title: "FastAPI Microservices & Typed DB Migrations",
              scenario:
                "Production FastAPI services mein SQLAlchemy 2.0 + Alembic migrations use hote hain taaki poore backend ko strong types, connection pooling aur N+1 free queries milein.",
              snippet: `stmt = select(User).options(selectinload(User.orders)).where(User.is_active == True)`,
            },
            commonMistakes: [
              {
                wrong: "Loop mein `u.orders` lazy-load karna bina `.options(selectinload(...))` ke",
                right: "`.options(selectinload(User.orders))` lagakar 2 queries mein sab load karo",
                why: "Loop mein lazy loading N+1 queries fire karke DB aur API dono ko slow kar deti hai.",
              },
            ],
            miniTask:
              "Socho agar same `email='meera@dev.in'` dobara insert karein to `unique=True` kaunsa error dega (`IntegrityError`).",
            keyTakeaways: [
              "ORM se tables Python classes ki tarah manage hoti hain.",
              "`with Session(engine) as session:` se session safely close hota hai.",
              "Relationships mein N+1 query se bachne ke liye eager loading (`selectinload`) use karo.",
            ],
          },
        },
        codeExample: `from sqlalchemy import String, create_engine, select\nfrom sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column\n\nclass Base(DeclarativeBase):\n    pass\n\nclass User(Base):\n    __tablename__ = "users"\n    id: Mapped[int] = mapped_column(primary_key=True)\n    name: Mapped[str] = mapped_column(String(50))\n    email: Mapped[str] = mapped_column(String(120), unique=True)\n\nengine = create_engine("sqlite:///:memory:")\nBase.metadata.create_all(engine)\n\nwith Session(engine) as session:\n    session.add(User(name="Meera", email="meera@dev.in"))\n    session.commit()\n    user = session.scalar(select(User).where(User.name == "Meera"))\n    print(user)`,
        quiz: {
          prompt: "Quick Check: What is the N+1 query problem in ORMs?",
          code: `users = session.scalars(select(User)).all()\nfor u in users:\n    print(u.orders)  # lazy-loaded inside loop!`,
          options: [
            { id: "a", label: "Syntax error in SQL" },
            {
              id: "b",
              label:
                "Running 1 query for users + N extra queries (one per user) for orders",
            },
            { id: "c", label: "Adding 1 extra row to every table" },
            { id: "d", label: "Database connection timeout" },
          ],
          correctId: "b",
          explanationCorrect:
            "Lazy-loading `u.orders` inside a loop fires 1 query for users plus N separate queries for each user—solved by `selectinload`.",
          explanationWrong:
            "N+1 means 1 parent query followed by N per-row queries inside a loop.",
          explanationCorrectHinglish:
            "Bilkul sahi! Loop ke andar `u.orders` har user ke liye alag query chalata hai (1 + N queries)—`selectinload` isse 2 queries mein solve kar deta hai!",
          explanationWrongHinglish:
            "N+1 matlab 1 users query + har user ke liye N alag orders queries loop ke andar!",
        },
      },
      {
        slug: "python-mongodb-pymongo",
        title: "MongoDB & PyMongo (NoSQL Documents)",
        readTime: "5 min",
        difficulty: "Intermediate",
        type: "Interactive",
        previewOnly: true,
        expectedOutput: `Inserted ID: 675a1f...\nFound user: {'name': 'Kabir', 'skills': ['Python', 'MongoDB']}`,
        summary:
          "Store flexible JSON-like documents in MongoDB with PyMongo, filter nested fields, and use `$set` updates cleanly.",
        keyTakeaways: [
          "MongoDB stores BSON/JSON-like documents in collections (looks just like Python dicts!).",
          "Use `insert_one`, `find_one`, `update_one({'...'}, {'$set': {...}})`, and `delete_one`.",
          "Always create indexes (`create_index`) on frequently queried fields like `email`.",
        ],
        explain: {
          en: {
            definition:
              "MongoDB is a schema-flexible NoSQL document database storing JSON-like BSON records in collections, accessed cleanly from Python via `pymongo` dictionaries.",
            whyCreated:
              "When products have wildly varying attributes (phones vs shirts) or fast-changing JSON schemas, rigid SQL column migrations slow iteration—NoSQL documents store nested structures natively.",
            summary:
              "MongoDB fits naturally with Python because every document in a Mongo collection behaves almost identically to a Python dictionary.",
            humanGuide: [
              "Unlike SQL tables where every row shares fixed columns, MongoDB collections store flexible JSON-like documents—great for evolving schemas, catalogs, and event logs.",
              "In `pymongo`, you insert Python dicts directly (`users.insert_one({'name': 'Kabir', 'skills': ['Python']})`) and query with filter dicts (`users.find_one({'name': 'Kabir'})`).",
              "Important gotcha: when updating a field, always wrap changes in `{'$set': {'plan': 'pro'}}`—passing `{'plan': 'pro'}` without `$set` in `replace_one` would overwrite the whole document!",
            ],
            lineByLine: [
              { code: 'client = MongoClient("mongodb://localhost:27017/")', meaning: "Connects a pooled `MongoClient` (create once at app startup, not per request)." },
              { code: 'users.insert_one({"name": "Kabir", "skills": [...]})', meaning: "Stores a nested Python dict + list directly as a BSON document." },
              { code: 'users.find_one({"name": "Kabir"}, {"_id": 0})', meaning: "Matches `'Kabir'` and uses projection `{'_id': 0}` so ObjectId isn't returned." },
            ],
            productionUseCase: {
              title: "E-Commerce Product Catalogs & User Activity Feeds",
              scenario:
                "Laptops have RAM/CPU attributes while Shoes have Size/Color—instead of 40 nullable SQL columns, marketplaces store flexible specs per item in MongoDB and query nested fields directly.",
              snippet: `products.create_index([("category", 1), ("price", 1)])\nproducts.find({"category": "laptops", "specs.ram_gb": {"$gte": 16}})`,
            },
            commonMistakes: [
              {
                wrong: "Opening a new `MongoClient(...)` inside every API request",
                right: "Instantiate ONE global `MongoClient` and share it across requests",
                why: "`MongoClient` already manages an internal thread-safe connection pool; creating it per request destroys latency.",
              },
            ],
            miniTask:
              "Write the `$set` update statement that adds `'plan': 'pro'` to Kabir's document without deleting `skills`.",
            keyTakeaways: [
              "Python dicts map 1-to-1 to MongoDB documents.",
              "Always use `$set` inside `update_one` / `update_many`.",
              "Add indexes on lookup keys so queries don't scan the entire collection.",
            ],
          },
          hinglish: {
            definition:
              "MongoDB ek NoSQL document database hai jo flexible JSON-like BSON objects store karta hai, aur `pymongo` Python dicts ke zariye usse query karta hai.",
            whyCreated:
              "Jab data ka structure har item mein alag ho (laptop vs shoes specs) aur baar-baar SQL schema migrate na karna pade, tab nested Python dicts seedha save karne ke liye MongoDB/PyMongo use hota hai.",
            summary:
              "MongoDB Python ke saath bahut naturally fit hota hai kyunki Mongo ka har document bilkul Python `dict` jaisa dikhta hai.",
            humanGuide: [
              "SQL mein har row ke columns fixed hote hain, jabki MongoDB mein har document apna flexible JSON/dict structure rakh sakta hai—product catalogs ya event logs ke liye super useful!",
              "`pymongo` mein aap seedha Python `dict` insert karte ho (`insert_one`) aur filter dict se find karte ho (`find_one`).",
              "Bas update karte waqt `{'$set': {'plan': 'pro'}}` lagana mat bhoolna—warna poora document replace ho sakta hai!",
            ],
            lineByLine: [
              { code: 'client = MongoClient("mongodb://localhost:27017/")', meaning: "Connection pool banata hai (app startup par ek baar banana chahiye)." },
              { code: 'users.insert_one({"name": "Kabir", "skills": [...]})', meaning: "Python dict aur list seedha BSON document bankar save hote hain." },
              { code: 'users.find_one({"name": "Kabir"}, {"_id": 0})', meaning: "Record dhoondh kar `_id` ko output se exclude karta hai." },
            ],
            productionUseCase: {
              title: "E-Commerce Mixed Product Catalogs & Event Logs",
              scenario:
                "Flipkart/Amazon par laptop mein RAM/SSD hota hai aur t-shirt mein Size/Fabric—MongoDB har category ke alag flexible JSON specs bina SQL schema migration ke store kar leta hai.",
              snippet: `products.create_index([("category", 1), ("price", 1)])\nproducts.find({"category": "laptops", "specs.ram_gb": {"$gte": 16}})`,
            },
            commonMistakes: [
              {
                wrong: "Har API request ke andar naya `MongoClient()` banana",
                right: "Startup par ek hi shared `MongoClient` reuse karo",
                why: "`MongoClient` ke andar apna thread-safe pool hota hai; baar-baar banana server slow kar deta hai.",
              },
            ],
            miniTask:
              "`users.update_one({'name': 'Kabir'}, {'$set': {'plan': 'pro'}})` query likh kar verify karo.",
            keyTakeaways: [
              "MongoDB documents = Python dicts.",
              "Partial update ke liye hamesha `$set` operator lagao.",
              "Fast queries ke liye `create_index()` zaroor lagao.",
            ],
          },
        },
        codeExample: `from pymongo import MongoClient\n\nclient = MongoClient("mongodb://localhost:27017/")\ndb = client["codevisual_db"]\nusers = db["users"]\n\nres = users.insert_one({"name": "Kabir", "skills": ["Python", "MongoDB"]})\nprint("Inserted ID:", res.inserted_id)\n\ndoc = users.find_one({"name": "Kabir"}, {"_id": 0})\nprint("Found user:", doc)`,
        quiz: {
          prompt: "Quick Check: Updating a single field in PyMongo",
          code: `users.update_one({"name": "Kabir"}, ???)`,
          options: [
            { id: "a", label: `{"$set": {"plan": "pro"}}` },
            { id: "b", label: `{"plan": "pro"}` },
            { id: "c", label: `{"$insert": {"plan": "pro"}}` },
            { id: "d", label: `("plan", "pro")` },
          ],
          correctId: "a",
          explanationCorrect:
            "`update_one` requires an atomic update operator like `$set` to modify specific fields.",
          explanationWrong:
            "Use `{'$set': {'plan': 'pro'}}` with `update_one`.",
          explanationCorrectHinglish:
            "Bilkul sahi! `update_one` mein specific field update karne ke liye `{'$set': ...}` operator lagta hai.",
          explanationWrongHinglish:
            "PyMongo `update_one` mein `{'$set': {'plan': 'pro'}}` dena zaroori hota hai!",
        },
      },
    ],
  },
  {
    id: "py-packages-ds",
    title: "Module 7: Modules, Built-in Libraries & Data Science / ML",
    description:
      "Packages, `json`/`re`/`datetime`, NumPy, Pandas, Matplotlib/Seaborn, Scikit-learn & PyTorch.",
    status: "upcoming",
    lessons: [
      {
        slug: "python-modules-packages-stdlib",
        title: "Modules, Packages (`__name__`) & Built-in Libraries",
        readTime: "6 min",
        difficulty: "Beginner",
        type: "Interactive",
        summary:
          "Organize multi-file projects with packages, use `if __name__ == '__main__':`, and leverage `json`, `re`, and `datetime`.",
        keyTakeaways: [
          "Every `.py` file is a module; a folder of modules is a package.",
          "`if __name__ == '__main__':` ensures demo/CLI code runs ONLY when executed directly, not when imported.",
          "Python's 'batteries-included' stdlib gives you `json`, `re` (regex), `datetime`, and `math` out of the box.",
        ],
        explain: {
          en: {
            definition:
              "Modules are single `.py` files, packages organize modules cleanly with `__name__ == '__main__'` entrypoint guards, and the stdlib provides `json`, `re`, and `datetime` out of the box.",
            whyCreated:
              "Keeping a whole app in one 5,000-line file becomes unmaintainable, and importing helper files accidentally ran top-level script code—modules + `__main__` guards keep codebases modular.",
            summary:
              "Before installing third-party packages, master organizing your own modules cleanly and using Python's built-in `json`, `datetime`, and `re` tools.",
            humanGuide: [
              "When another file imports `from utils import calc_tax`, Python runs `utils.py` top to bottom! Wrapping test/CLI code inside `if __name__ == '__main__':` prevents side effects during imports.",
              "And Python's standard library already handles JSON APIs (`json.loads`/`json.dumps`), timezone-aware dates (`datetime.now(timezone.utc)`), and pattern extraction (`re.findall`).",
            ],
            lineByLine: [
              { code: "data = json.loads(payload)", meaning: "Parses a raw JSON string into a Python `dict`." },
              { code: 'datetime.now(timezone.utc).strftime("%Y-%m-%d")', meaning: "Formats the current timezone-aware UTC date cleanly." },
              { code: 're.findall(r"#(\\d+)", text)', meaning: "Extracts every numeric order ID following `#` as a list (`['104', '209', '512']`)." },
            ],
            productionUseCase: {
              title: "Webhook Verification, UTC Timestamps & Log Parsers",
              scenario:
                "Production webhooks parse raw JSON (`json.loads`), store timestamps in UTC (`datetime.now(timezone.utc)`) so multi-region servers stay consistent, and extract ticket/order IDs with compiled `re` regexes.",
              snippet: `if __name__ == "__main__":\n    uvicorn.run("app.main:app", host="0.0.0.0", port=8000)`,
            },
            commonMistakes: [
              {
                wrong: "Using naive `datetime.now()` for database timestamps or naming a script `json.py`",
                right: "Use `datetime.now(timezone.utc)` and never shadow stdlib filenames",
                why: "Naive datetimes break across server timezones, and a file named `json.py` shadows Python's built-in `json` module!",
              },
            ],
            miniTask:
              "Use `json.dumps(data, indent=2)` to pretty-print `data` back into formatted JSON.",
            keyTakeaways: [
              "Always guard script entrypoints with `if __name__ == '__main__':`.",
              "Use `datetime.now(timezone.utc)` instead of deprecated `utcnow()`.",
              "Use `json.dumps(obj, indent=2)` and `json.loads(text)` for JSON.",
            ],
          },
          hinglish: {
            definition:
              "Har `.py` file ek module hai, packages multiple files organize karte hain, `__name__ == '__main__'` entrypoint guard lagata hai, aur `json`/`re`/`datetime` built-in libraries hain.",
            whyCreated:
              "Poora project ek 5,000-line file mein rakhna mushkil tha aur `import` karne par helper file ka script code chal jata tha—clean modular projects ke liye packages aur `__main__` guard bane.",
            summary:
              "Multi-file Python projects ko modules/packages mein organize karo, `if __name__ == '__main__':` lagao, aur built-in `json`, `re`, `datetime` use karo.",
            humanGuide: [
              "Jab koi file `import utils` karti hai to `utils.py` upar se neeche run hoti hai! Isliye script chalane wala code hamesha `if __name__ == '__main__':` ke andar rakho taaki import par accidental code na chale.",
              "Bina koi external library install kiye Python khud `json`, `re` (Regex), aur `datetime` deta hai.",
            ],
            lineByLine: [
              { code: "data = json.loads(payload)", meaning: "JSON string ko Python `dict` mein badla." },
              { code: 'datetime.now(timezone.utc).strftime("%Y-%m-%d")', meaning: "Timezone-aware UTC date format ki." },
              { code: 're.findall(r"#(\\d+)", text)', meaning: "`#` ke baad aane wale saare order numbers regex se nikale." },
            ],
            productionUseCase: {
              title: "Webhook Parsing, UTC Timestamps & Ticket Extractors",
              scenario:
                "Microservices JSON payloads `json.loads` se parse karti hain, DB mein UTC time (`datetime.now(timezone.utc)`) save karti hain taaki India/US servers mein time mismatch na ho, aur `re` se IDs extract karti hain.",
              snippet: `if __name__ == "__main__":\n    uvicorn.run("app.main:app", host="0.0.0.0", port=8000)`,
            },
            commonMistakes: [
              {
                wrong: "Apni test file ka naam `json.py` ya `random.py` rakh dena",
                right: "Unique filenames (`my_json_test.py`) aur `timezone.utc` use karo",
                why: "`json.py` rakhne se Python original `json` library ki jagah aapki file import karke `AttributeError` de deta hai!",
              },
            ],
            miniTask:
              "`print(json.dumps(data, indent=2))` add karke pretty JSON print karo.",
            keyTakeaways: [
              "Entrypoint code `if __name__ == '__main__':` ke andar rakho.",
              "UTC time ke liye `datetime.now(timezone.utc)` use karo.",
              "JSON parse/serialize ke liye `json.loads` / `json.dumps`.",
            ],
          },
        },
        codeExample: `from datetime import datetime, timezone\nimport json\nimport re\n\npayload = '{"user": "Aarav", "tags": ["python", "ml"]}'\ndata = json.loads(payload)\nprint("Parsed JSON:", data["user"], "| Time:", datetime.now(timezone.utc).strftime("%Y-%m-%d"))\n\ntext = "Orders: #104, #209, #512"\nprint("Extracted IDs:", re.findall(r"#(\\d+)", text))`,
        quiz: {
          prompt: "Quick Check: Why use `if __name__ == '__main__':`?",
          code: `if __name__ == "__main__":\n    run_server()`,
          options: [
            { id: "a", label: "Required syntax for all Python files" },
            {
              id: "b",
              label:
                "Runs `run_server()` only when the file is executed directly, not when imported",
            },
            { id: "c", label: "Makes functions run faster" },
            { id: "d", label: "Imports all modules automatically" },
          ],
          correctId: "b",
          explanationCorrect:
            "When run directly, `__name__` is `'__main__'`; when imported by another file, `__name__` is the module name, skipping `run_server()`.",
          explanationWrong:
            "`__name__ == '__main__'` prevents script code from running when the file is imported as a module.",
          explanationCorrectHinglish:
            "Bilkul sahi! Direct chalane par `__name__` `'__main__'` hota hai, import karne par nahi—to server sirf direct run par start hoga.",
          explanationWrongHinglish:
            "Import hone par unintended execution rokne ke liye `if __name__ == '__main__':` lagate hain!",
        },
      },
      {
        slug: "python-numpy-pandas",
        title: "Data Science Core: NumPy & Pandas",
        readTime: "7 min",
        difficulty: "Intermediate",
        type: "Interactive",
        previewOnly: true,
        expectedOutput: `NumPy doubled: [20 40 60]\nMean: 20.0\nTop city:\n  city  revenue\n0 Delhi    5400`,
        summary:
          "Process millions of numbers 50x faster with NumPy vectorized arrays and clean/aggregate tabular datasets with Pandas DataFrames.",
        keyTakeaways: [
          "NumPy stores homogeneous C arrays contiguously and vectorizes math (`arr * 2`) without Python loops.",
          "Pandas `DataFrame` gives Excel/SQL-like filtering, `.groupby()`, `.fillna()`, and `.read_csv()`.",
          "Avoid iterating DataFrames row-by-row with `.iterrows()`; use vectorized column operations instead.",
        ],
        explain: {
          en: {
            definition:
              "NumPy provides contiguous C-backed `ndarray` math primitives with vectorization, while Pandas adds labeled SQL/Excel-like `DataFrame` tables for cleaning and aggregating structured data.",
            whyCreated:
              "Pure Python lists scatter objects in RAM and run dynamic type checks per iteration, making 10-million-row math 50x slower—NumPy/Pandas bring compiled C array speed to Python analytics.",
            summary:
              "NumPy gives Python C-speed vectorized math arrays; Pandas turns CSVs, Excel sheets, and SQL tables into programmable DataFrames.",
            humanGuide: [
              "A regular Python list holds pointers scattered in RAM, so looping over 10 million numbers in Python is slow. NumPy packs raw floats/ints tightly in C memory so `arr * 2` or `arr.mean()` runs in compiled C at lightning speed!",
              "Pandas builds on top of NumPy to give you labeled tables (`DataFrame`): filtering `df[df['revenue'] > 1000]`, grouping `df.groupby('city')['revenue'].sum()`, and handling missing `NaN` values cleanly.",
            ],
            lineByLine: [
              { code: "arr = np.array([10, 20, 30])", meaning: "Creates a contiguous C-backed NumPy array instead of Python pointers." },
              { code: "arr * 2", meaning: "Vectorized multiplication across all elements in compiled C with zero `for` loops." },
              { code: 'df.groupby("city", as_index=False)["revenue"].sum()', meaning: "Aggregates total revenue per city cleanly like a SQL `GROUP BY`." },
            ],
            productionUseCase: {
              title: "Daily Revenue ETL & ML Feature Engineering",
              scenario:
                "Data teams ingest millions of order/sensor rows from S3 Parquet/CSV files with Pandas, clean nulls, compute rolling metrics via NumPy vectorized columns, and output clean feature tables for ML models in seconds.",
              snippet: `df["margin"] = (df["revenue"] - df["cost"]) / df["revenue"].clip(lower=1)`,
            },
            commonMistakes: [
              {
                wrong: "Looping over DataFrame rows with `for i, row in df.iterrows(): ...`",
                right: "Use vectorized column math (`df['total'] = df['qty'] * df['price']`)",
                why: "`.iterrows()` converts every row back into slow Python Series objects—often 100x slower than vectorized expressions.",
              },
            ],
            miniTask:
              "Write a filter `df[df['revenue'] > 2500]` to select only high-revenue rows.",
            keyTakeaways: [
              "Use NumPy vectorized operations (`arr * 2`) instead of Python `for` loops.",
              "Pandas `df.groupby(...).agg(...)` replaces complex nested dict counters.",
              "Inspect new datasets fast with `df.head()`, `df.info()`, and `df.describe()`.",
            ],
          },
          hinglish: {
            definition:
              "NumPy C-memory par based vectorized math arrays (`ndarray`) deta hai, aur Pandas tabular datasets handle karne ke liye labeled `DataFrame` tables deta hai.",
            whyCreated:
              "Normal Python lists par 1 crore numbers multiply karne mein loop bahut slow chalta tha—Data Science ko C jaisi speed aur Excel/SQL jaisi power dene ke liye NumPy/Pandas bane.",
            summary:
              "NumPy Python ko C-level fast vector math deta hai, aur Pandas CSV/Excel/SQL tables ko super-powerful DataFrames mein badal deta hai.",
            humanGuide: [
              "Normal Python list par 1 crore numbers multiply karne mein loop slow padta hai. NumPy numbers ko C array mein pack karta hai—to `arr * 2` ya `arr.mean()` bina `for` loop ke 50x fast chalta hai!",
              "Pandas NumPy ke upar Excel/SQL jaisi table (`DataFrame`) deta hai: `df[df['age'] > 18]` se filter, `df.groupby('city')['sales'].sum()` se grouping, aur `.fillna()` se missing values handle ho jati hain.",
            ],
            lineByLine: [
              { code: "arr = np.array([10, 20, 30])", meaning: "Contiguous C-memory wala fast NumPy array banaya." },
              { code: "arr * 2", meaning: "Bina Python loop ke poora array C speed mein multiply hua." },
              { code: 'df.groupby("city", as_index=False)["revenue"].sum()', meaning: "SQL `GROUP BY` ki tarah city-wise total revenue nikala." },
            ],
            productionUseCase: {
              title: "Analytics Reports & ML Feature Engineering",
              scenario:
                "Analytics teams lakhon CSV/Parquet rows ko Pandas mein load karke missing values clean karti hain aur vectorized column formulas se ML features seconds mein banati hain.",
              snippet: `df["margin"] = (df["revenue"] - df["cost"]) / df["revenue"].clip(lower=1)`,
            },
            commonMistakes: [
              {
                wrong: "Pandas par `for i, row in df.iterrows():` chalana",
                right: "Direct vectorized columns (`df['total'] = df['qty'] * df['price']`) use karo",
                why: "`.iterrows()` har row par slow Python objects banata hai—vectorization se 50-100x speed milti hai!",
              },
            ],
            miniTask:
              "`df[df['revenue'] > 2500]` condition socho aur dekho kaunsi rows filter hongi.",
            keyTakeaways: [
              "Python loop ki jagah NumPy vectorized operations (`arr * 2`) use karo.",
              "Tabular data cleaning & aggregation ke liye Pandas DataFrame best hai.",
              "Dataset samajhne ke liye `df.info()` aur `df.describe()` chalao.",
            ],
          },
        },
        codeExample: `import numpy as np\nimport pandas as pd\n\narr = np.array([10, 20, 30])\nprint("NumPy doubled:", arr * 2)\nprint("Mean:", arr.mean())\n\ndf = pd.DataFrame({\n    "city": ["Delhi", "Mumbai", "Delhi"],\n    "revenue": [3000, 2100, 2400],\n})\nsummary = df.groupby("city", as_index=False)["revenue"].sum()\nprint("Top city:\\n", summary.sort_values("revenue", ascending=False).head(1))`,
        quiz: {
          prompt: "Quick Check: Why is NumPy `arr * 2` faster than `[x * 2 for x in py_list]`?",
          code: `import numpy as np\na = np.arange(1_000_000)\nb = a * 2`,
          options: [
            { id: "a", label: "NumPy uses internet cloud GPUs" },
            {
              id: "b",
              label:
                "Contiguous homogeneous memory + compiled C vectorized loops",
            },
            { id: "c", label: "NumPy skips multiplying odd numbers" },
            { id: "d", label: "It converts numbers into strings" },
          ],
          correctId: "b",
          explanationCorrect:
            "NumPy stores identical data types contiguously and executes loops in compiled C without Python type-checking overhead per element.",
          explanationWrong:
            "NumPy's speed comes from contiguous memory + compiled C vectorization.",
          explanationCorrectHinglish:
            "Bilkul sahi! NumPy contiguous C array mein compiled vectorized loops chalata hai bina per-element Python overhead ke.",
          explanationWrongHinglish:
            "NumPy ki speed contiguous C memory aur compiled vectorization se aati hai!",
        },
      },
      {
        slug: "python-matplotlib-seaborn",
        title: "Visualization: Matplotlib & Seaborn",
        readTime: "5 min",
        difficulty: "Intermediate",
        type: "Interactive",
        previewOnly: true,
        expectedOutput: `Saved chart -> sales_trend.png (4 data points plotted)`,
        summary:
          "Plot line charts, histograms, heatmaps, and distribution plots cleanly with Matplotlib and Seaborn.",
        keyTakeaways: [
          "Matplotlib (`plt.plot`, `plt.bar`) gives total low-level control over every axis, label, and annotation.",
          "Seaborn builds directly on Pandas DataFrames for beautiful statistical charts (`histplot`, `heatmap`, `boxplot`) in 1 line.",
          "Always label axes, add titles, and call `plt.tight_layout()` before `plt.savefig()`.",
        ],
        explain: {
          en: {
            definition:
              "Matplotlib is Python's low-level 2D plotting library (`Figure`/`Axes`), while Seaborn builds high-level statistical plots (`heatmap`, `boxplot`, `histplot`) directly on Pandas DataFrames.",
            whyCreated:
              "Raw tables of 10,000 numbers hide trends, outliers, and feature correlations; visual plotting libraries let analysts and ML engineers spot patterns in seconds.",
            summary:
              "Matplotlib is your foundational plotting canvas; Seaborn sits right on top of it to generate crisp statistical charts straight from Pandas DataFrames.",
            humanGuide: [
              "Think of Matplotlib as painting with fine brushes (`fig, ax = plt.subplots()`): you control every tick, legend, and grid line. Seaborn is like high-level templates: pass a Pandas DataFrame `sns.boxplot(data=df, x='city', y='salary')` and get clean colors and confidence intervals immediately.",
            ],
            lineByLine: [
              { code: 'sns.set_theme(style="darkgrid")', meaning: "Applies a clean grid theme across Matplotlib/Seaborn figures." },
              { code: "fig, ax = plt.subplots()", meaning: "Creates an explicit Figure and Axes object for reliable plotting." },
              { code: 'ax.plot(months, sales, marker="o")', meaning: "Draws the line chart with dot markers at every month." },
              { code: 'plt.tight_layout(); plt.savefig("sales_trend.png", dpi=150)', meaning: "Prevents cut-off axis labels and exports a high-resolution PNG." },
            ],
            productionUseCase: {
              title: "Automated Weekly Executive PDF/Slack Reports",
              scenario:
                "Analytics cron jobs render Matplotlib/Seaborn PNG charts (`io.BytesIO` in memory with `plt.close(fig)`), attach them to automated Slack alerts or PDF reports, and avoid memory leaks on long-running servers.",
              snippet: `fig, ax = plt.subplots()\nsns.heatmap(df.corr(numeric_only=True), annot=True, ax=ax)\nfig.savefig("corr.png", dpi=150)\nplt.close(fig)`,
            },
            commonMistakes: [
              {
                wrong: "Calling `plt.figure()` in a loop inside a web server without `plt.close(fig)`",
                right: "Always close figures (`plt.close(fig)`) and use non-GUI backend (`matplotlib.use('Agg')`)",
                why: "Unclosed Matplotlib figures stay cached in RAM until your server crashes with OOM, and GUI backends fail in headless Docker containers.",
              },
            ],
            miniTask:
              "Notice how `ax.bar(months, sales)` can swap the line chart into a bar chart with one line!",
            keyTakeaways: [
              "Use `fig, ax = plt.subplots()` for clean object-oriented Matplotlib charts.",
              "Use Seaborn (`sns.heatmap`, `sns.scatterplot`) for quick EDA on DataFrames.",
              "Save crisp charts for reports with `plt.savefig('chart.png', dpi=150)`.",
            ],
          },
          hinglish: {
            definition:
              "Matplotlib 2D charts draw karne ki base library hai, aur Seaborn uske upar Pandas DataFrames ke liye 1-line statistical plots (`heatmap`, `boxplot`) deta hai.",
            whyCreated:
              "Hazaaron numbers ki raw table dekh kar trends ya outliers samajhna mushkil hota hai—data ko aasaan charts aur heatmaps mein dikhane ke liye Matplotlib aur Seaborn banaye gaye.",
            summary:
              "Matplotlib plotting ka base engine hai jisse aap har axis control karte ho, aur Seaborn Pandas DataFrame se 1 line mein sundar statistical charts bana deta hai.",
            humanGuide: [
              "Matplotlib mein `fig, ax = plt.subplots()` se aap line, bar ya scatter chart ke har detail ko customize kar sakte ho. Seaborn usi ke upar bana hai: bas `sns.barplot(data=df, x='city', y='sales')` do aur clean chart ready!",
            ],
            lineByLine: [
              { code: 'sns.set_theme(style="darkgrid")', meaning: "Clean darkgrid visual theme apply ki." },
              { code: "fig, ax = plt.subplots()", meaning: "Clean Figure aur Axes objects banaye." },
              { code: 'ax.plot(months, sales, marker="o")', meaning: "Har point par dot marker ke saath line chart draw kiya." },
              { code: 'plt.tight_layout(); plt.savefig("sales_trend.png", dpi=150)', meaning: "Labels katne se bachaye aur crisp high-DPI PNG save ki." },
            ],
            productionUseCase: {
              title: "Automated Slack Charts & Headless Server Reports",
              scenario:
                "Backend analytics jobs har subah charts generate karke Slack/Email par bhejte hain—jahan headless Docker container mein `Agg` backend aur `plt.close(fig)` memory leak rokta hai.",
              snippet: `fig, ax = plt.subplots()\nsns.heatmap(df.corr(numeric_only=True), annot=True, ax=ax)\nfig.savefig("corr.png", dpi=150)\nplt.close(fig)`,
            },
            commonMistakes: [
              {
                wrong: "Server par har request mein chart banakar `plt.close(fig)` bhool jana",
                right: "Export ke baad hamesha `plt.close(fig)` call karo",
                why: "Open figures RAM mein jama hoti rehti hain aur server Out-Of-Memory se crash ho sakta hai.",
              },
            ],
            miniTask:
              "`ax.plot(...)` ko `ax.bar(months, sales)` se replace karke dekho bar chart kaise banega.",
            keyTakeaways: [
              "Clean plots ke liye `fig, ax = plt.subplots()` pattern use karo.",
              "EDA aur correlation heatmaps ke liye Seaborn best hai.",
              "Report images save karne ke liye `plt.savefig(..., dpi=150)` lagao.",
            ],
          },
        },
        codeExample: `import matplotlib.pyplot as plt\nimport seaborn as sns\n\nmonths = ["Jan", "Feb", "Mar", "Apr"]\nsales = [120, 180, 165, 240]\n\nsns.set_theme(style="darkgrid")\nfig, ax = plt.subplots()\nax.plot(months, sales, marker="o")\nax.set_title("Monthly Revenue")\nax.set_ylabel("₹ (in thousands)")\nplt.tight_layout()\nplt.savefig("sales_trend.png", dpi=150)`,
        quiz: {
          prompt: "Quick Check: Which chart shows feature correlations best?",
          code: `# You want to visualize df.corr() across 8 numeric columns`,
          options: [
            { id: "a", label: "Pie chart" },
            { id: "b", label: "sns.heatmap(df.corr(), annot=True)" },
            { id: "c", label: "3D bar chart" },
            { id: "d", label: "Text table" },
          ],
          correctId: "b",
          explanationCorrect:
            "A color-coded `sns.heatmap` with `annot=True` makes strong positive/negative correlations stand out immediately.",
          explanationWrong:
            "`sns.heatmap(df.corr(), annot=True)` is the standard way to inspect correlation matrices.",
          explanationCorrectHinglish:
            "Bilkul sahi! `sns.heatmap(df.corr(), annot=True)` correlation matrix dekhne ka best tarika hai.",
          explanationWrongHinglish:
            "Correlation matrix ke liye `sns.heatmap(df.corr(), annot=True)` use hota hai!",
        },
      },
      {
        slug: "python-ml-scikit-learn",
        title: "Machine Learning with Scikit-learn",
        readTime: "7 min",
        difficulty: "Advanced",
        type: "Interactive",
        previewOnly: true,
        expectedOutput: `Model Accuracy: 1.00 | Prediction for [5.1, 3.5]: [0]`,
        summary:
          "Avoid data leakage with `train_test_split`, build reproducible `Pipeline`s (`StandardScaler` + Estimator), and evaluate models properly.",
        keyTakeaways: [
          "Always split data (`train_test_split`) BEFORE scaling or fitting—never leak test stats into training!",
          "Wrap preprocessing + model inside `sklearn.pipeline.Pipeline`.",
          "Pick metrics wisely: Accuracy fails on imbalanced data (use Precision, Recall, F1, or ROC-AUC).",
        ],
        explain: {
          en: {
            definition:
              "Scikit-learn is Python's unified classical machine learning toolkit offering `.fit()`/`.predict()` estimators, train-test splitters, and leak-proof `Pipeline` transformers.",
            whyCreated:
              "Before Scikit-learn, every ML algorithm had different math APIs and developers accidentally leaked `X_test` statistics during scaling—`Pipeline` standardizes training and prevents leakage.",
            summary:
              "Scikit-learn gives every ML algorithm the exact same `.fit()` -> `.predict()` interface, and `Pipeline` prevents data leakage between train and test sets.",
            humanGuide: [
              "Beginner ML mistake #1: running `scaler.fit_transform(X)` on the ENTIRE dataset before splitting into train and test! That leaks test set mean/variance into your model.",
              "Putting `StandardScaler()` and `LogisticRegression()` inside `make_pipeline(...)` guarantees scaling learns ONLY from `X_train` and applies cleanly to `X_test` and future production inputs!",
            ],
            lineByLine: [
              { code: "train_test_split(X, y, test_size=0.2, random_state=42)", meaning: "Holds out 20% unseen test data reproducibly before touching any scaler/model." },
              { code: "make_pipeline(StandardScaler(), LogisticRegression(...))", meaning: "Chains preprocessing + classifier so they fit and serialize together." },
              { code: "model.fit(X_train, y_train)", meaning: "Fits scaler ONLY on `X_train`, then trains the classifier on scaled features." },
              { code: "model.score(X_test, y_test)", meaning: "Automatically scales `X_test` using train stats and evaluates accuracy." },
            ],
            productionUseCase: {
              title: "Churn Prediction, Fraud Scoring & Joblib Deployment",
              scenario:
                "ML engineers save the full `Pipeline` object via `joblib.dump(model, 'churn_v1.joblib')` so FastAPI inference servers just pass raw request arrays into `model.predict_proba(X)` with identical scaling guaranteed.",
              snippet: `import joblib\njoblib.dump(model, "model_pipeline.joblib")  # saves scaler + classifier together!`,
            },
            commonMistakes: [
              {
                wrong: "X_scaled = scaler.fit_transform(X) before train_test_split(X_scaled, y)",
                right: "Split first, then put `StandardScaler()` inside a `Pipeline` fit on `X_train`",
                why: "Scaling the whole dataset beforehand leaks test set distribution into training, giving fake inflated scores.",
              },
            ],
            miniTask:
              "Think how you would swap `LogisticRegression` for `RandomForestClassifier` inside `make_pipeline(...)` without changing `.fit` or `.score`!",
            keyTakeaways: [
              "Split train/test FIRST; fit scalers ONLY on `X_train`.",
              "Use `Pipeline` so preprocessing + model deploy as one unit.",
              "Use F1 / ROC-AUC when classes are imbalanced (e.g., fraud detection).",
            ],
          },
          hinglish: {
            definition:
              "Scikit-learn classical ML (Regression, Classification, Clustering) ki unified library hai jisme common `.fit()`/`.predict()` API aur leak-free `Pipeline` milte hain.",
            whyCreated:
              "Har ML algorithm ke liye alag API likhna aur test data leakage ki galti rokna mushkil tha—Scikit-learn ne sabhi models ko ek standard interface aur safe `Pipeline` diya.",
            summary:
              "Scikit-learn mein har ML model ka `.fit()` aur `.predict()` interface same rehta hai—aur `Pipeline` train-test data leakage se bachata hai.",
            humanGuide: [
              "ML ki sabse badi galti: poore data par pehle `StandardScaler` chala kar phir `train_test_split` karna! Isse test data ki jaankari training mein leak ho jati hai.",
              "`make_pipeline(StandardScaler(), LogisticRegression())` use karne se scaler sirf `X_train` se seekhta hai aur production mein ek hi object deploy hota hai!",
            ],
            lineByLine: [
              { code: "train_test_split(X, y, test_size=0.2, random_state=42)", meaning: "20% unseen test data ko pehle hi alag kar diya." },
              { code: "make_pipeline(StandardScaler(), LogisticRegression(...))", meaning: "Scaling aur model ko ek safe pipeline mein joda." },
              { code: "model.fit(X_train, y_train)", meaning: "Scaler sirf `X_train` se fit hua, test data bilkul unseen raha." },
              { code: "model.score(X_test, y_test)", meaning: "`X_test` ko transform karke model ki asli accuracy nikali." },
            ],
            productionUseCase: {
              title: "Fraud / Churn Scoring with Single-File `joblib` Deploy",
              scenario:
                "Production ML services poore `Pipeline` ko `joblib.dump()` se save karti hain—isse live FastAPI endpoint par raw user data aate hi exact same scaling + prediction ek call mein ho jata hai.",
              snippet: `import joblib\njoblib.dump(model, "model_pipeline.joblib")  # scaler + model ek saath save`,
            },
            commonMistakes: [
              {
                wrong: "`train_test_split` se pehle `scaler.fit_transform(X)` chalana",
                right: "Pehle split karo aur scaler ko `Pipeline` ke andar rakho",
                why: "Pehle scale karne se test set ka mean/std leak hokar jhoothi high accuracy dikhati hai.",
              },
            ],
            miniTask:
              "Dekho `LogisticRegression` ki jagah `RandomForestClassifier` lagane par `.fit()` aur `.score()` bilkul nahi badalte!",
            keyTakeaways: [
              "Pehle `train_test_split`, phir sirf `X_train` par fit karo.",
              "Preprocessing + Model ko `Pipeline` mein band karo.",
              "Imbalanced data par Accuracy ke bajaye F1 / ROC-AUC dekho.",
            ],
          },
        },
        codeExample: `from sklearn.datasets import load_iris\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\n\nX, y = load_iris(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)\n\nmodel = make_pipeline(StandardScaler(), LogisticRegression(max_iter=500))\nmodel.fit(X_train, y_train)\nprint(f"Model Accuracy: {model.score(X_test, y_test):.2f}")`,
        quiz: {
          prompt: "Quick Check: Avoiding data leakage in Scikit-learn",
          code: `# When should StandardScaler.fit() run?`,
          options: [
            { id: "a", label: "On the full dataset before train_test_split" },
            { id: "b", label: "Only on X_train (inside a Pipeline) after splitting" },
            { id: "c", label: "Only on X_test" },
            { id: "d", label: "Only on y_train labels" },
          ],
          correctId: "b",
          explanationCorrect:
            "Fitting scalers on `X_train` only (ideally via `Pipeline`) ensures test data never leaks into training statistics.",
          explanationWrong:
            "Never fit preprocessing on the full dataset or `X_test`—only fit on `X_train`!",
          explanationCorrectHinglish:
            "Bilkul sahi! Scaler ko sirf `X_train` par fit karne (Pipeline mein) se data leakage nahi hota.",
          explanationWrongHinglish:
            "Full data par scaler fit karne se test data leak ho jata hai—sirf `X_train` par fit karo!",
        },
      },
      {
        slug: "python-dl-pytorch-tensorflow",
        title: "Deep Learning Foundations: PyTorch & TensorFlow",
        readTime: "6 min",
        difficulty: "Advanced",
        type: "Interactive",
        previewOnly: true,
        expectedOutput: `Output shape: torch.Size([4, 2]) | Loss: 0.6912`,
        summary:
          "Understand tensors, automatic differentiation (`autograd`), and the 4-step PyTorch training loop (`forward -> loss -> backward -> step`).",
        keyTakeaways: [
          "Tensors are GPU-ready multidimensional arrays (just like NumPy arrays with autograd).",
          "Always call `optimizer.zero_grad()` before `loss.backward()` so gradients don't accumulate accidentally.",
          "Switch to `model.eval()` and `with torch.no_grad():` during inference to save RAM and disable Dropout.",
        ],
        explain: {
          en: {
            definition:
              "PyTorch and TensorFlow are GPU-accelerated deep learning frameworks combining multidimensional Tensors, automatic differentiation (`autograd`), and composable neural layers.",
            whyCreated:
              "Computing gradients by hand across millions of neural network weights is impossible, and NumPy cannot run on GPUs—autograd + GPU tensors unlocked modern Vision & LLMs.",
            summary:
              "PyTorch and TensorFlow power modern LLMs and vision models—at their core, training is just Tensors + Autograd + a clean 4-step loop.",
            humanGuide: [
              "Every PyTorch training step follows the exact same rhythm: (1) `optimizer.zero_grad()` clears old gradients, (2) `preds = model(x)` runs forward pass, (3) `loss.backward()` computes gradients via chain rule, and (4) `optimizer.step()` updates weights.",
              "When serving predictions in production, wrap inference in `model.eval()` + `with torch.no_grad():` so PyTorch skips storing gradient graphs and runs fast!",
            ],
            lineByLine: [
              { code: "nn.Sequential(nn.Linear(8, 16), nn.ReLU(), nn.Linear(16, 2))", meaning: "Builds a 2-layer neural network mapping 8 features to 2 class logits." },
              { code: "optimizer.zero_grad()", meaning: "Clears previous batch gradients so they don't add up." },
              { code: "loss = loss_fn(out, y); loss.backward()", meaning: "Computes cross-entropy loss and backpropagates gradients through autograd." },
              { code: "optimizer.step()", meaning: "Updates neural network weights using Adam." },
            ],
            productionUseCase: {
              title: "AI Model Inference Servers (Vision, Audio & LLM Fine-Tuning)",
              scenario:
                "Whether serving image classifiers or fine-tuned transformers over FastAPI/Triton, teams export `state_dict()` weights and wrap inference endpoints in `model.eval()` + `with torch.inference_mode():` to double throughput and halve GPU VRAM.",
              snippet: `model.eval()\nwith torch.inference_mode():\n    probs = torch.softmax(model(batch), dim=-1)`,
            },
            commonMistakes: [
              {
                wrong: "Forgetting `optimizer.zero_grad()` or leaving `model.train()` on during evaluation",
                right: "Always call `optimizer.zero_grad()` per step and `model.eval()` + `torch.no_grad()` for inference",
                why: "Without `zero_grad()`, gradients accumulate infinitely across batches; without `model.eval()`, Dropout gives random outputs in prod!",
              },
            ],
            miniTask:
              "Notice why wrapping steps 11-15 inside `for epoch in range(5):` would reduce `loss.item()` across iterations!",
            keyTakeaways: [
              "Training loop: `zero_grad()` → `forward` → `loss.backward()` → `optimizer.step()`.",
              "Use `.to('cuda')` or `.to('mps')` to run tensors on GPU.",
              "Always use `model.eval()` + `torch.no_grad()` at inference time.",
            ],
          },
          hinglish: {
            definition:
              "PyTorch aur TensorFlow GPU-accelerated deep learning frameworks hain jo Tensors, neural network layers, aur automatic backpropagation (`autograd`) dete hain.",
            whyCreated:
              "Crore parameters wale neural nets ke gradients haath se nikalna namumkin hai aur NumPy GPU par nahi chalta—isliye GPU Tensors aur autograd wale PyTorch/TensorFlow banaye gaye.",
            summary:
              "PyTorch aur TensorFlow modern AI/LLMs ki neev hain—training loop hamesha 4 steps mein chalta hai: `zero_grad -> forward -> backward -> step`.",
            humanGuide: [
              "PyTorch mein har batch par yeh 4 lines fix hoti hain: `optimizer.zero_grad()` (purane gradients saaf karo), `preds = model(x)` (forward pass), `loss.backward()` (gradients nikalo), aur `optimizer.step()` (weights update karo).",
              "Production mein prediction karte waqt `model.eval()` aur `with torch.no_grad():` lagana zaroori hai taaki memory bache aur Dropout band ho jaye!",
            ],
            lineByLine: [
              { code: "nn.Sequential(nn.Linear(8, 16), nn.ReLU(), nn.Linear(16, 2))", meaning: "8 inputs se 2 classes predict karne wala 2-layer neural net." },
              { code: "optimizer.zero_grad()", meaning: "Pichhle step ke gradients zero kiye." },
              { code: "loss = loss_fn(out, y); loss.backward()", meaning: "Loss calculate karke backprop se har weight ka gradient nikala." },
              { code: "optimizer.step()", meaning: "Adam optimizer se weights update kiye." },
            ],
            productionUseCase: {
              title: "Production AI Inference (GPU / FastAPI Serving)",
              scenario:
                "Live AI servers model ko `model.eval()` + `torch.inference_mode()` mein run karte hain taaki gradient graph memory waste na kare aur Dropout deterministic results de.",
              snippet: `model.eval()\nwith torch.inference_mode():\n    probs = torch.softmax(model(batch), dim=-1)`,
            },
            commonMistakes: [
              {
                wrong: "Loop mein `optimizer.zero_grad()` bhool jana ya prod mein `model.eval()` na lagana",
                right: "Training mein `zero_grad()` aur prediction mein `model.eval()` + `torch.no_grad()` lagao",
                why: "`zero_grad()` ke bina purane gradients judte rehte hain aur `model.train()` mein Dropout random answer deta hai!",
              },
            ],
            miniTask:
              "Lines 11–15 ko `for epoch in range(10):` loop mein rakh kar socho `loss.item()` kaise ghat-ta jayega.",
            keyTakeaways: [
              "`zero_grad` → `forward` → `backward` → `step` rhythm yaad rakho.",
              "Tensors GPU-accelerated arrays hote hain.",
              "Inference ke time `model.eval()` + `torch.no_grad()` lagao.",
            ],
          },
        },
        codeExample: `import torch\nimport torch.nn as nn\n\nmodel = nn.Sequential(nn.Linear(8, 16), nn.ReLU(), nn.Linear(16, 2))\noptimizer = torch.optim.Adam(model.parameters(), lr=1e-3)\nloss_fn = nn.CrossEntropyLoss()\n\nx = torch.randn(4, 8)\ny = torch.tensor([0, 1, 0, 1])\n\noptimizer.zero_grad()\nout = model(x)\nloss = loss_fn(out, y)\nloss.backward()\noptimizer.step()\nprint(f"Output shape: {out.shape} | Loss: {loss.item():.4f}")`,
        quiz: {
          prompt: "Quick Check: Why call `with torch.no_grad():` during inference?",
          code: `model.eval()\nwith torch.no_grad():\n    preds = model(x_test)`,
          options: [
            { id: "a", label: "It trains the model faster" },
            {
              id: "b",
              label: "Disables gradient tracking, saving memory and speeding up inference",
            },
            { id: "c", label: "Deletes model weights after prediction" },
            { id: "d", label: "Converts PyTorch model to TensorFlow" },
          ],
          correctId: "b",
          explanationCorrect:
            "Inference doesn't need backpropagation, so `torch.no_grad()` skips building the computation graph—cutting RAM and speeding up predictions.",
          explanationWrong:
            "`torch.no_grad()` disables autograd graph tracking during inference.",
          explanationCorrectHinglish:
            "Bilkul sahi! Prediction ke time backprop nahi karna hota, to `torch.no_grad()` RAM bachata hai aur speed badhata hai.",
          explanationWrongHinglish:
            "`torch.no_grad()` inference ke dauran gradient graph banana band karta hai!",
        },
      },
    ],
  },
  {
    id: "py-web-production",
    title: "Module 8: Web Development (Flask, Django, FastAPI) & Production",
    description:
      "Flask + Jinja2, Django MVT, FastAPI REST APIs, Type Hints, Asyncio, Testing, Logging & Packaging.",
    status: "upcoming",
    lessons: [
      {
        slug: "python-flask-jinja2",
        title: "Web Backends with Flask & Jinja2 Templates",
        readTime: "6 min",
        difficulty: "Intermediate",
        type: "Interactive",
        previewOnly: true,
        expectedOutput: `GET /api/health -> 200 {"status": "ok"}\nRendered Jinja2 -> <h1>Hello, Aarav!</h1>`,
        summary:
          "Build lightweight Python web servers and server-rendered HTML templates with Flask routes and Jinja2 (`{{ var }}`).",
        keyTakeaways: [
          "Flask is a minimal micro-framework—you pick your own ORM, auth, and folder structure.",
          "Return dicts from Flask routes to automatically emit JSON responses (`jsonify`).",
          "Jinja2 escapes HTML variables (`{{ name }}`) automatically to prevent XSS attacks.",
        ],
        explain: {
          en: {
            definition:
              "Flask is a minimal Python WSGI micro-framework mapping URL routes via decorators, paired with Jinja2 for auto-escaped server-side HTML templating.",
            whyCreated:
              "Small APIs and internal microservices don't always need a heavy framework's rigid structure—Flask keeps HTTP routing tiny and flexible while Jinja2 prevents raw string HTML XSS bugs.",
            summary:
              "Flask lets you spin up a Python web route or JSON API in 6 lines, while Jinja2 renders dynamic HTML pages safely with auto-escaping.",
            humanGuide: [
              "In Flask, `@app.get('/api/health')` uses Python decorators (Module 2!) to map a URL directly to a Python function. Return a dict for a JSON API, or call `render_template('home.html', user='Aarav')` to render Jinja2 HTML.",
              "Jinja2 lets you embed `{{ user }}` and `{% for item in items %}...{% endfor %}` inside HTML—and auto-escapes `<script>` tags so attackers can't inject XSS!",
            ],
            lineByLine: [
              { code: "app = Flask(__name__)", meaning: "Creates the Flask WSGI application instance using current module path." },
              { code: '@app.get("/api/health")', meaning: "Binds HTTP GET requests at `/api/health` to the `health()` function." },
              { code: 'return jsonify({"status": "ok"})', meaning: "Serializes Python dict into an `application/json` HTTP 200 response." },
              { code: 'render_template_string("<h1>Hello, {{ name }}!</h1>", name=name)', meaning: "Renders Jinja2 template while auto-escaping unsafe HTML in `name`." },
            ],
            productionUseCase: {
              title: "Health Checks, Microservices & Internal Admin Dashboards",
              scenario:
                "Container orchestrators (Kubernetes/Render/ECS) ping a lightweight Flask `/api/health` endpoint every 10 seconds to verify DB connectivity, while Flask apps in production run behind Gunicorn (`gunicorn -w 4 app:app`) rather than `app.run()`.",
              snippet: `@app.get("/api/health")\ndef health():\n    return {"status": "ok", "version": "1.0.0"}, 200`,
            },
            commonMistakes: [
              {
                wrong: "Running Flask's `app.run(debug=True)` in production",
                right: "Deploy with a WSGI server (`gunicorn -w 4 app:app`) and `debug=False`",
                why: "`app.run(debug=True)` handles 1 request poorly and exposes an interactive debugger console that lets attackers run arbitrary Python!",
              },
            ],
            miniTask:
              "Design a `/api/square/<int:n>` Flask route returning `{'n': n, 'square': n * n}`.",
            keyTakeaways: [
              "Flask routes are decorator-driven (`@app.get`, `@app.post`).",
              "Great for microservices, internal tools, and quick prototypes.",
              "Jinja2 auto-escapes variables to guard against XSS.",
            ],
          },
          hinglish: {
            definition:
              "Flask ek lightweight WSGI micro-framework hai jo decorators se URL routes map karta hai, aur Jinja2 safe auto-escaped HTML templates render karne ka engine hai.",
            whyCreated:
              "Chhoti APIs aur microservices ke liye heavy boilerplate se bachne ke liye Flask bana, aur HTML mein `<script>` XSS injection rokne ke liye Jinja2 auto-escaping banayi gayi.",
            summary:
              "Flask se 6 lines mein Python web server aur JSON API ban jati hai, aur Jinja2 templates HTML ke andar dynamic data safely render karte hain.",
            humanGuide: [
              "Flask ek lightweight micro-framework hai. `@app.get('/api/health')` decorator laga kar function se dict return kar do to JSON API ready, aur `render_template('home.html', name='Aarav')` se HTML page ready!",
              "Jinja2 `{{ name }}` ko auto-escape karta hai taaki koi `<script>` daal kar XSS attack na kar sake.",
            ],
            lineByLine: [
              { code: "app = Flask(__name__)", meaning: "Flask WSGI application object create kiya." },
              { code: '@app.get("/api/health")', meaning: "URL route ko Python function se map kiya." },
              { code: 'return jsonify({"status": "ok"})', meaning: "Proper JSON headers (`application/json`) ke saath HTTP 200 response bheja." },
              { code: 'render_template_string("<h1>Hello, {{ name }}!</h1>", name=name)', meaning: "Jinja2 auto-escaping ke saath dynamic HTML render ki." },
            ],
            productionUseCase: {
              title: "Kubernetes Health Probes & Gunicorn Deployment",
              scenario:
                "Production microservices mein `/api/health` endpoint container uptime check karta hai, aur server `app.run()` ki jagah `gunicorn -w 4 app:app` par chalta hai.",
              snippet: `@app.get("/api/health")\ndef health():\n    return {"status": "ok", "version": "1.0.0"}, 200`,
            },
            commonMistakes: [
              {
                wrong: "Production server par `app.run(debug=True)` chhod dena",
                right: "`gunicorn` / `waitress` use karo aur `debug=False` rakho",
                why: "`debug=True` error page par interactive console khol deta hai jisse server hack ho sakta hai!",
              },
            ],
            miniTask:
              "Socho `/api/square/<int:n>` route likhna ho jo `{'n': n, 'square': n*n}` return kare to kaise likhoge.",
            keyTakeaways: [
              "Flask decorator-based routing (`@app.get`, `@app.post`) use karta hai.",
              "Microservices aur small APIs ke liye super fast setup.",
              "Jinja2 HTML auto-escaping se XSS se bachata hai.",
            ],
          },
        },
        codeExample: `from flask import Flask, jsonify, render_template_string\n\napp = Flask(__name__)\n\n@app.get("/api/health")\ndef health():\n    return jsonify({"status": "ok"})\n\n@app.get("/hello/<name>")\ndef hello(name):\n    return render_template_string("<h1>Hello, {{ name }}!</h1>", name=name)`,
        quiz: {
          prompt: "Quick Check: How does Jinja2 protect against basic XSS?",
          code: `<h1>Welcome, {{ username }}</h1>`,
          options: [
            { id: "a", label: "It deletes all HTML files" },
            {
              id: "b",
              label: "It auto-escapes HTML characters like `<` and `>` inside `{{ }}`",
            },
            { id: "c", label: "It encrypts URLs" },
            { id: "d", label: "It blocks POST requests" },
          ],
          correctId: "b",
          explanationCorrect:
            "Jinja2 auto-escapes `<`, `>`, and quotes inside `{{ ... }}` in `.html` templates so injected `<script>` tags render safely as text.",
          explanationWrong:
            "Jinja2 escapes special HTML characters in `{{ ... }}` by default.",
          explanationCorrectHinglish:
            "Bilkul sahi! Jinja2 `{{ }}` ke andar `<` aur `>` ko escape kar deta hai taaki script tags execute na hon.",
          explanationWrongHinglish:
            "Jinja2 HTML special characters ko default auto-escape karta hai!",
        },
      },
      {
        slug: "python-django-orm-views",
        title: "Django (Batteries-Included MVT, ORM & Admin)",
        readTime: "6 min",
        difficulty: "Intermediate",
        type: "Interactive",
        previewOnly: true,
        expectedOutput: `Django Migration OK | Admin ready at /admin | Courses count: 3`,
        summary:
          "Understand Django's MVT architecture (Models, Views, Templates), automatic migrations, and built-in `/admin` dashboard.",
        keyTakeaways: [
          "Django is batteries-included: ORM, migrations, authentication, CSRF protection, and `/admin` come out of the box.",
          "MVT stands for Model (DB schema), View (request logic), Template (HTML/JSON output).",
          "`makemigrations` + `migrate` keep database schema changes version-controlled.",
        ],
        explain: {
          en: {
            definition:
              "Django is a full-stack 'batteries-included' MVT (Model-View-Template) framework bundling an ORM, schema migrations, auth, CSRF protection, and a ready `/admin` UI.",
            whyCreated:
              "Rebuilding login flows, admin dashboards, CSRF security, and SQL migrations from scratch on every startup project wastes weeks—Django provides battle-tested defaults out of the box.",
            summary:
              "While Flask gives you a blank canvas, Django hands you the full toolkit—ORM, migrations, user auth, security middleware, and an instant `/admin` panel.",
            humanGuide: [
              "Need user login, permissions, an admin dashboard to edit courses, and Postgres migrations in a day? That's why teams pick Django (or Django REST Framework).",
              "You define a `class Course(models.Model):`, run `python manage.py makemigrations && migrate`, register it in `admin.py`, and Django gives you a full database table AND admin CRUD panel immediately!",
            ],
            lineByLine: [
              { code: "class Course(models.Model):", meaning: "Declares a Django ORM model backed by a SQL database table." },
              { code: "title = models.CharField(max_length=120)", meaning: "Creates a constrained string column automatically included in migrations." },
              { code: 'Course.objects.filter(published=True).values_list("title", flat=True)', meaning: "Queries only published titles cleanly in one SQL `SELECT title`." },
              { code: 'return JsonResponse({"courses": titles})', meaning: "Encodes the list directly into a JSON HTTP response." },
            ],
            productionUseCase: {
              title: "Rapid SaaS Backends & Internal Operations Admin (Instagram / Sentry Scale)",
              scenario:
                "Teams use Django + Django REST Framework to ship user accounts, permissions, Postgres migrations, and a full operations `/admin` portal where non-engineers can manage orders/courses safely on Day 1.",
              snippet: `@admin.register(Course)\nclass CourseAdmin(admin.ModelAdmin):\n    list_display = ("title", "published")`,
            },
            commonMistakes: [
              {
                wrong: "Keeping `SECRET_KEY` hardcoded, `DEBUG = True`, or looping `order.user` without `select_related('user')`",
                right: "Load `SECRET_KEY` from `os.environ`, set `DEBUG = False`, and use `select_related` / `prefetch_related`",
                why: "Leaking `SECRET_KEY` compromises session cookies, `DEBUG = True` leaks env variables, and missing `select_related` causes N+1 slowdowns.",
              },
            ],
            miniTask:
              "What migration commands must you run right after adding `price = models.IntegerField(default=0)` to `Course`?",
            keyTakeaways: [
              "MVT = Model (`models.py`), View (`views.py`), Template (`urls.py` routes to views).",
              "Built-in CSRF, auth, and `/admin` save weeks of boilerplate.",
              "Always track DB changes with `makemigrations` and `migrate`.",
            ],
          },
          hinglish: {
            definition:
              "Django ek 'batteries-included' full-stack MVT web framework hai jisme ORM, migrations, authentication, security aur built-in `/admin` panel saath milta hai.",
            whyCreated:
              "Har naye startup project mein login, security aur admin dashboard scratch se banane mein hafte lagte the—tezi aur security se full backends ship karne ke liye Django bana.",
            summary:
              "Jahan Flask minimal hai, wahin Django 'batteries-included' framework hai—ORM, migrations, login/auth, security aur `/admin` dashboard sab built-in milta hai!",
            humanGuide: [
              "Agar aapko 1 din mein user login, permissions, Postgres migrations, aur ek ready-made Admin panel chahiye, to Django best choice hai.",
              "Bas `models.py` mein `class Course(models.Model):` likho, `makemigrations` + `migrate` chalao, aur `admin.py` mein register karte hi poora CRUD admin panel taiyar!",
            ],
            lineByLine: [
              { code: "class Course(models.Model):", meaning: "Django ORM model jo DB table represent karta hai." },
              { code: "title = models.CharField(max_length=120)", meaning: "Max 120 chars wala SQL string column." },
              { code: 'Course.objects.filter(published=True).values_list("title", flat=True)', meaning: "Sirf published courses ke titles ek SQL query mein nikalta hai." },
              { code: 'return JsonResponse({"courses": titles})', meaning: "JSON HTTP response return karta hai." },
            ],
            productionUseCase: {
              title: "Day-1 Admin Portal & Full SaaS Backends",
              scenario:
                "EdTech aur SaaS companies Django + DRF choose karti hain kyunki isse user auth, migrations aur content team ke liye `/admin` panel bina extra UI code likhe turant mil jata hai.",
              snippet: `@admin.register(Course)\nclass CourseAdmin(admin.ModelAdmin):\n    list_display = ("title", "published")`,
            },
            commonMistakes: [
              {
                wrong: "Production mein `DEBUG = True` chhodna ya FK loops mein `select_related()` na lagana",
                right: "`DEBUG = False`, secrets env vars mein, aur FK queries par `select_related('user')` use karo",
                why: "`DEBUG = True` error par sensitive settings dikha deta hai aur `select_related` ke bina N+1 queries lagti hain.",
              },
            ],
            miniTask:
              "`Course` model mein `price` field add karne ke baad kaunse 2 `manage.py` commands chalane honge?",
            keyTakeaways: [
              "Django MVT (Model-View-Template) architecture follow karta hai.",
              "Auth, CSRF protection aur `/admin` out-of-the-box aate hain.",
              "Schema updates hamesha migrations se track hote hain.",
            ],
          },
        },
        codeExample: `from django.db import models\nfrom django.http import JsonResponse\n\nclass Course(models.Model):\n    title = models.CharField(max_length=120)\n    published = models.BooleanField(default=True)\n\ndef active_courses(request):\n    titles = list(Course.objects.filter(published=True).values_list("title", flat=True))\n    return JsonResponse({"courses": titles})`,
        quiz: {
          prompt: "Quick Check: Applying Django model changes to the database",
          code: `# After adding a new field to models.py, which commands update the DB?`,
          options: [
            { id: "a", label: "django startapp" },
            { id: "b", label: "python manage.py makemigrations && python manage.py migrate" },
            { id: "c", label: "pip install django-db" },
            { id: "d", label: "python manage.py collectstatic" },
          ],
          correctId: "b",
          explanationCorrect:
            "`makemigrations` generates the migration file from your `models.py` diff, and `migrate` applies it to the database.",
          explanationWrong:
            "Use `makemigrations` to create the schema migration and `migrate` to apply it.",
          explanationCorrectHinglish:
            "Bilkul sahi! Pehle `makemigrations` migration file banata hai, phir `migrate` DB table update karta hai.",
          explanationWrongHinglish:
            "Schema update karne ke liye `makemigrations` aur phir `migrate` chalate hain!",
        },
      },
      {
        slug: "python-fastapi-rest-apis",
        title: "Modern REST APIs with FastAPI & Pydantic",
        readTime: "6 min",
        difficulty: "Advanced",
        type: "Interactive",
        previewOnly: true,
        expectedOutput: `POST /orders -> 201 {"order_id": 101, "item": "Course", "qty": 2}`,
        summary:
          "Build high-speed async REST APIs with automatic request validation (Pydantic) and interactive Swagger docs (`/docs`).",
        keyTakeaways: [
          "FastAPI uses Python Type Hints + Pydantic to validate JSON payloads automatically.",
          "Invalid requests automatically receive clean HTTP `422 Unprocessable Entity` errors.",
          "Interactive OpenAPI/Swagger UI is auto-generated at `/docs` with zero extra code.",
        ],
        explain: {
          en: {
            definition:
              "FastAPI is a modern ASGI Python web framework combining `async/await` concurrency, Pydantic schema validation, and automatic interactive OpenAPI (`/docs`) generation.",
            whyCreated:
              "Legacy sync Python frameworks blocked while waiting on I/O and forced manual JSON field checks + manual Swagger docs—FastAPI uses type hints to automate both at high speed.",
            summary:
              "FastAPI combines Python's Type Hints, Pydantic validation, and `async/await` to give you blazing-fast REST APIs with auto-generated Swagger docs.",
            humanGuide: [
              "In older frameworks, you had to manually write `if 'qty' not in data or not isinstance(data['qty'], int): return 400`. In FastAPI, you simply declare a Pydantic `BaseModel` with `qty: int = Field(gt=0)`!",
              "FastAPI parses the JSON, validates every field, converts types, and generates interactive API docs at `/docs` automatically.",
            ],
            lineByLine: [
              { code: "class OrderIn(BaseModel):", meaning: "Defines a Pydantic schema declaring exact JSON types & constraints." },
              { code: "qty: int = Field(gt=0)", meaning: "Rejects zero or negative quantities automatically with HTTP `422`." },
              { code: '@app.post("/orders", status_code=201)', meaning: "Registers an async HTTP POST endpoint returning `201 Created` on success." },
              { code: "async def create_order(order: OrderIn):", meaning: "Injects validated `order` model straight into your handler." },
            ],
            productionUseCase: {
              title: "High-Throughput AI Inference & Microservice Gateways",
              scenario:
                "FastAPI is the #1 Python choice for LLM wrappers, payment microservices, and high-concurrency APIs—combining non-blocking `async` I/O, strict Pydantic v2 validation, dependency injection (`Depends(get_db)`), and auto Swagger `/docs`.",
              snippet: `@app.post("/v1/chat", response_model=ChatOut)\nasync def chat(req: ChatIn, user=Depends(current_user)): ...`,
            },
            commonMistakes: [
              {
                wrong: "Running blocking `time.sleep(5)` or synchronous `requests.get()` inside `async def` routes",
                right: "Use `await asyncio.sleep()` / `httpx.AsyncClient()`, OR declare the route as plain `def`",
                why: "Blocking calls inside `async def` freeze the entire event loop for all concurrent users!",
              },
            ],
            miniTask:
              "Think what field type & `Field(...)` constraint prevents an empty `item` string (`min_length=1`).",
            keyTakeaways: [
              "Pydantic models validate incoming JSON and serialize outgoing responses.",
              "Supports both `async def` (high concurrency) and `def` endpoints.",
              "Auto-generated Swagger docs live at `/docs`.",
            ],
          },
          hinglish: {
            definition:
              "FastAPI ek high-speed ASGI framework hai jo Type Hints, Pydantic JSON validation, `async/await` concurrency aur automatic `/docs` Swagger UI deta hai.",
            whyCreated:
              "Purane frameworks mein JSON validation aur Swagger docs haath se likhne padte the aur sync I/O slow hota tha—FastAPI type hints se validation, docs aur async speed sab automatic deta hai.",
            summary:
              "FastAPI Python ke Type Hints, Pydantic validation aur `async/await` ko jodkar super-fast REST APIs aur automatic `/docs` (Swagger UI) deta hai.",
            humanGuide: [
              "Purane frameworks mein har field manually check karni padti thi (`if 'qty' not in body...`). FastAPI mein bas ek Pydantic `BaseModel` (`qty: int = Field(gt=0)`) define karo—galat input par FastAPI khud `422` validation error de deta hai!",
              "Aur server start karte hi `/docs` par interactive Swagger UI khud ban jata hai!",
            ],
            lineByLine: [
              { code: "class OrderIn(BaseModel):", meaning: "Pydantic schema jo request JSON ke rules set karta hai." },
              { code: "qty: int = Field(gt=0)", meaning: "`0` ya negative quantity par automatic `422` error bhejta hai." },
              { code: '@app.post("/orders", status_code=201)', meaning: "POST endpoint jo success par `201 Created` return karta hai." },
              { code: "async def create_order(order: OrderIn):", meaning: "Validated `order` object seedha function mein milta hai." },
            ],
            productionUseCase: {
              title: "AI / LLM Gateways & High-Speed Microservices",
              scenario:
                "AI APIs aur modern microservices mein FastAPI sabse zyada chalta hai kyunki isme `async/await`, Pydantic v2 strict JSON validation, aur `/docs` testing UI bina extra effort ke milti hai.",
              snippet: `@app.post("/v1/chat", response_model=ChatOut)\nasync def chat(req: ChatIn, user=Depends(current_user)): ...`,
            },
            commonMistakes: [
              {
                wrong: "`async def` route ke andar blocking `requests.get()` ya `time.sleep()` chalana",
                right: "`httpx.AsyncClient` + `await` use karo, ya normal `def` route banao",
                why: "`async def` mein blocking code poora event loop jam kar deta hai aur baaki users atak jate hain!",
              },
            ],
            miniTask:
              "Khali `item: ''` rokne ke liye `item: str = Field(min_length=1)` kaise lagate hain dekho.",
            keyTakeaways: [
              "Pydantic automatic request validation karta hai.",
              "Async aur sync dono routes cleanly support hote hain.",
              "`/docs` par auto-generated API testing UI milti hai.",
            ],
          },
        },
        codeExample: `from fastapi import FastAPI\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\n\nclass OrderIn(BaseModel):\n    item: str\n    qty: int = Field(gt=0)\n\n@app.post("/orders", status_code=201)\nasync def create_order(order: OrderIn):\n    return {"order_id": 101, "item": order.item, "qty": order.qty}`,
        quiz: {
          prompt: "Quick Check: FastAPI validation failure status code",
          code: `# Client sends {"item": "Book", "qty": -3} to OrderIn(qty: int = Field(gt=0))`,
          options: [
            { id: "a", label: "200 OK" },
            { id: "b", label: "404 Not Found" },
            { id: "c", label: "422 Unprocessable Entity" },
            { id: "d", label: "500 Internal Server Error" },
          ],
          correctId: "c",
          explanationCorrect:
            "FastAPI + Pydantic rejects invalid request schemas with HTTP `422` and a detailed field error JSON.",
          explanationWrong:
            "Pydantic validation errors in FastAPI return HTTP `422` automatically.",
          explanationCorrectHinglish:
            "Bilkul sahi! Galat payload par FastAPI + Pydantic automatic `422` status aur clear error message deta hai.",
          explanationWrongHinglish:
            "FastAPI mein Pydantic schema fail hone par `422 Unprocessable Entity` return hota hai!",
        },
      },
      {
        slug: "python-type-hints-pydantic",
        title: "Type Hints, `Protocol` & Static Checking",
        readTime: "6 min",
        difficulty: "Intermediate",
        type: "Interactive",
        summary:
          "Catch bugs before running code with static type hints (`str | None`, `TypedDict`, `Protocol`) checked by `mypy`/`pyright`.",
        keyTakeaways: [
          "Type hints don't slow Python down—tools like `mypy`/`pyright` check them ahead of time.",
          "`Protocol` enables clean structural typing (duck typing with type safety).",
          "At API boundaries, pair type hints with runtime validators like Pydantic.",
        ],
        explain: {
          en: {
            definition:
              "Type Hints (`str | None`, `Protocol`) annotate expected parameter and return types statically so IDE linters and CI tools (`mypy`, `pyright`) catch bugs before runtime.",
            whyCreated:
              "Dynamic typing works great in 50-line scripts, but in 500,000-line production repos, forgetting a function can return `None` causes runtime `AttributeError` crashes—type hints catch them early.",
            summary:
              "Modern production Python uses type hints everywhere so your IDE and CI (`mypy`/`pyright`) catch `None` bugs before users ever hit them.",
            humanGuide: [
              "Type hints document contracts (`str | None`) so callers remember to handle `None`, and `Protocol` lets you mock services cleanly without forcing inheritance.",
            ],
            lineByLine: [
              { code: "class Notifier(Protocol):", meaning: "Defines a structural contract—any class with `.send(msg: str) -> str` satisfies it automatically." },
              { code: "class EmailNotifier:", meaning: "Implements `.send()` cleanly WITHOUT needing `class EmailNotifier(Notifier):` inheritance." },
              { code: "def notify_user(service: Notifier, user: str | None) -> str:", meaning: "Explicitly documents that `user` may be `None`." },
              { code: "if user is None: return ...", meaning: "Type-narrowing guard so static checkers prove `user` is `str` below this line." },
            ],
            productionUseCase: {
              title: "CI Type-Safety Gates (`mypy` / `pyright`) & Clean Test Fakes",
              scenario:
                "Large teams (Dropbox, Stripe, Instagram) enforce `mypy --strict` or `pyright` in GitHub Actions so null-dereference bugs fail PR checks in 5 seconds, and use `Protocol` so unit tests pass lightweight fake notifiers without subclassing.",
              snippet: `class CacheStore(Protocol):\n    def get(self, key: str) -> str | None: ...`,
            },
            commonMistakes: [
              {
                wrong: "Assuming `def f(x: int):` automatically rejects strings at runtime or omitting `None` guards",
                right: "Enforce types via `mypy`/`pyright` in CI and use Pydantic `BaseModel` for external JSON inputs",
                why: "Python ignores annotations at runtime; static checkers catch internal bugs and Pydantic validates untrusted inputs.",
              },
            ],
            miniTask:
              "Add an `SMSNotifier` class with `.send(self, msg: str) -> str` and pass it into `notify_user(SMSNotifier(), None)`!",
            keyTakeaways: [
              "Use `X | None` for nullable values.",
              "Run `mypy`/`pyright` in CI.",
              "Use `Protocol` for clean mockable interfaces.",
            ],
          },
          hinglish: {
            definition:
              "Type Hints (`str | None`, `Protocol`) Python code mein expected types document karte hain taaki IDE aur `mypy`/`pyright` execution se pehle hi type/None bugs pakad lein.",
            whyCreated:
              "Chhoti scripts mein dynamic typing mast hai, par lakhon lines ke team codebase mein `None` crash aur galat type bugs code chalane se pehle pakadne ke liye Type Hints bane.",
            summary:
              "Production Python mein Type Hints har jagah lagte hain taaki `mypy`/`pyright` run karne se pehle hi `None` aur wrong-type bugs pakad le.",
            humanGuide: [
              "`str | None` callers ko yaad dilata hai ki `None` check karna hai, aur `Protocol` services ko bina inheritance ke mockable banata hai.",
            ],
            lineByLine: [
              { code: "class Notifier(Protocol):", meaning: "Duck-typing interface: jis bhi class mein `.send(msg)` hoga woh automatically `Notifier` maani jayegi." },
              { code: "class EmailNotifier:", meaning: "Bina `Notifier` inherit kiye interface satisfy karta hai." },
              { code: "user: str | None", meaning: "Caller ko saaf batata hai ki `user` `None` ho sakta hai." },
              { code: "if user is None: return ...", meaning: "Type guard ke baad checker sure ho jata hai ki niche `user` pakka `str` hai." },
            ],
            productionUseCase: {
              title: "GitHub CI (`mypy`/`pyright`) & Clean Test Mocking",
              scenario:
                "Badi Python teams CI pipeline mein `pyright`/`mypy` chalati hain taaki `None` attribute crash deploy se pehle pakda jaye, aur unit tests mein `Protocol` se real Stripe/Email service ko bina heavy mocks ke fake kar sakte hain.",
              snippet: `class CacheStore(Protocol):\n    def get(self, key: str) -> str | None: ...`,
            },
            commonMistakes: [
              {
                wrong: "Yeh manna ki `def add(x: int):` runtime par string aane par TypeError dega",
                right: "Static check ke liye `mypy`/`pyright` aur external API data ke liye Pydantic lagao",
                why: "Python runtime par hints check nahi karta—sirf IDE/CI aur Pydantic validate karte hain.",
              },
            ],
            miniTask:
              "Ek `SMSNotifier` class add karo jisme `.send` method ho, aur `notify_user(SMSNotifier(), None)` Run karo!",
            keyTakeaways: [
              "Nullable values ke liye `X | None` use karo.",
              "CI mein `mypy`/`pyright` chalao.",
              "`Protocol` se clean testable interfaces bante hain.",
            ],
          },
        },
        codeExample: `from typing import Protocol\n\nclass Notifier(Protocol):\n    def send(self, msg: str) -> str: ...\n\nclass EmailNotifier:\n    def send(self, msg: str) -> str:\n        return f"Email sent: {msg}"\n\ndef notify_user(service: Notifier, user: str | None) -> str:\n    if user is None:\n        return "Skipped anonymous user"\n    return service.send(f"Welcome {user}")\n\nprint(notify_user(EmailNotifier(), "Aarav"))`,
        quiz: {
          prompt: "Quick Check: Runtime effect of `name: str`",
          code: `def greet(name: str) -> str:\n    return f"Hi {name}"\n\nprint(greet(123))`,
          options: [
            { id: "a", label: "Raises TypeError automatically" },
            {
              id: "b",
              label:
                "Prints `Hi 123` (hints are checked statically, not at runtime)",
            },
            { id: "c", label: "Returns None" },
            { id: "d", label: "SyntaxError" },
          ],
          correctId: "b",
          explanationCorrect:
            "Python ignores type hints at runtime unless a runtime validator (like Pydantic) enforces them.",
          explanationWrong:
            "Type hints are for static checkers (`mypy`/`pyright`), so `greet(123)` prints `Hi 123`.",
          explanationCorrectHinglish:
            "Sahi! Python runtime par type hints enforce nahi karta, isliye `Hi 123` print hoga.",
          explanationWrongHinglish:
            "Type hints static check ke liye hote hain—runtime par `greet(123)` `Hi 123` print kar dega!",
        },
      },
      {
        slug: "python-asyncio-concurrency",
        title: "Event Loop, `async/await` vs Threading vs Multiprocessing",
        readTime: "7 min",
        difficulty: "Advanced",
        type: "Visualizer",
        visualizer: "async-loop",
        summary:
          "Choose the right concurrency model: `asyncio` for high-concurrency I/O, threads for blocking I/O, and multiprocessing for CPU work.",
        keyTakeaways: [
          "I/O-bound (APIs, DB): use `async/await` (`asyncio.gather`).",
          "CPU-bound (ML math, video): use `ProcessPoolExecutor` / `multiprocessing` to bypass the GIL.",
          "Never call blocking `time.sleep()` inside `async def`—it freezes the event loop!",
        ],
        explain: {
          en: {
            definition:
              "`asyncio` enables cooperative multitasking on one thread via `async`/`await` for I/O-bound work, whereas threading shares OS threads and multiprocessing uses parallel CPU processes.",
            whyCreated:
              "Waiting synchronously on 500 network APIs wastes 99% CPU time idling, and Python's GIL blocks CPU-heavy threads—so `asyncio` (I/O) and `multiprocessing` (CPU) solve each bottleneck cleanly.",
            summary:
              "A single waiter (`asyncio` Event Loop) serves 1,000 tables efficiently by taking the next order while the kitchen cooks—but blocking work freezes everyone.",
            humanGuide: [
              "A single waiter (`asyncio` Event Loop) serves 1,000 tables efficiently by taking the next order while the kitchen cooks (`await db_query()`). Every `await` yields control back to the Event Loop so other requests keep progressing.",
              "Never call synchronous blocking code (`time.sleep()`, `requests.get()`) inside an `async def` route—it freezes the entire worker! For heavy CPU math (image resizing, ML inference), spawn `ProcessPoolExecutor` / `multiprocessing` across CPU cores.",
            ],
            lineByLine: [
              { code: `yield / await`, meaning: "Cooperatively pauses the current task so another task can run on the same thread." },
              { code: `asyncio.gather(a(), b())`, meaning: "Runs multiple independent I/O tasks concurrently and waits for all results." },
              { code: `ProcessPoolExecutor`, meaning: "Offloads CPU-heavy math to separate OS processes, bypassing Python's GIL." },
            ],
            productionUseCase: {
              title: "High-Concurrency FastAPI Gateways & AI Streaming",
              scenario: "FastAPI / LangChain / LLM gateways use `async/await` with `httpx.AsyncClient` to call 3–5 external microservices or vector DBs in parallel (`asyncio.gather`) instead of waiting sequentially.",
              snippet: `user, orders = await asyncio.gather(\n    fetch_user(uid),\n    fetch_orders(uid),\n)`,
            },
            commonMistakes: [
              {
                wrong: `async def handler():\n    time.sleep(2)  # freezes ALL users!`,
                right: `async def handler():\n    await asyncio.sleep(2)  # non-blocking`,
                why: "Blocking `time.sleep` or `requests.get` inside `async def` blocks the event loop thread for every concurrent user.",
              },
            ],
            miniTask: "Add a third task `task('API-C', 3)` to `queue` and watch how tasks interleave step-by-step.",
            keyTakeaways: [
              "`asyncio` = high-concurrency I/O.",
              "Never block the event loop with sync I/O.",
              "`multiprocessing` bypasses the GIL for CPU work.",
            ],
          },
          hinglish: {
            definition:
              "`asyncio` I/O-bound tasks ke liye ek thread par `async`/`await` cooperative concurrency chalata hai, jabki CPU-heavy tasks ke liye `multiprocessing` alag CPU cores use karta hai.",
            whyCreated:
              "500 API/DB calls ka ek-ek karke wait karne mein server slow padta hai (`asyncio` isse bachta hai), aur Python ke GIL ki wajah se heavy math ko parallel chalane ke liye `multiprocessing` bana.",
            summary:
              "`asyncio` ek smart waiter hai jo kitchen wait ke dauran doosri table sambhal leta hai—lekin sync/CPU kaam se poora loop ruk jata hai!",
            humanGuide: [
              "Ek single waiter (`asyncio` event loop) `await` milte hi doosre user ki request sambhal leta hai, isliye 1 thread par hazaron I/O requests fast chalti hain.",
              "Lekin `async def` ke andar kabhi blocking `time.sleep()` ya `requests.get()` mat chalana—warna poora server atak jayega! Heavy CPU math ke liye `multiprocessing` use karo.",
            ],
            lineByLine: [
              { code: `yield / await`, meaning: "Current task ko pause karke Event Loop ko doosra task chalane deta hai." },
              { code: `asyncio.gather(a(), b())`, meaning: "Do independent API/DB calls ko ek saath parallel chalata hai." },
              { code: `ProcessPoolExecutor`, meaning: "Heavy CPU kaam ko alag CPU cores par chalakar GIL bypass karta hai." },
            ],
            productionUseCase: {
              title: "FastAPI Microservices & Parallel LLM/DB Calls",
              scenario: "Production backends mein ek page load karne ke liye User, Orders, aur Recommendations teenon APIs ko `asyncio.gather()` se parallel fetch kiya jata hai—time 3x kam ho jata hai!",
              snippet: `user, orders = await asyncio.gather(\n    fetch_user(uid),\n    fetch_orders(uid),\n)`,
            },
            commonMistakes: [
              {
                wrong: `async def handler():\n    time.sleep(2)  # sabhi users freeze!`,
                right: `async def handler():\n    await asyncio.sleep(2)  # non-blocking`,
                why: "`async def` mein sync `time.sleep` ya `requests` chalane se poora event loop block ho jata hai.",
              },
            ],
            miniTask: "`queue` mein ek teesra task `task('API-C', 3)` add karke run karo aur interleaving dekho.",
            keyTakeaways: [
              "I/O concurrency ke liye `async/await` best hai.",
              "Event loop ko blocking calls se freeze mat karo.",
              "Heavy CPU ke liye `multiprocessing` use karo.",
            ],
          },
        },
        codeExample: `def task(name, steps):\n    for i in range(1, steps + 1):\n        print(f"{name}: step {i}")\n        yield\n\nqueue = [task("API-A", 2), task("API-B", 2)]\nwhile queue:\n    current = queue.pop(0)\n    try:\n        next(current)\n        queue.append(current)\n    except StopIteration:\n        print("Task completed!")`,
        quiz: {
          prompt: "Quick Check: Best tool for heavy CPU image resizing",
          code: `# Resize 500 large PNGs across 8 CPU cores`,
          options: [
            { id: "a", label: "asyncio.gather()" },
            { id: "b", label: "ProcessPoolExecutor / multiprocessing" },
            { id: "c", label: "Single while loop" },
            { id: "d", label: "functools.wraps" },
          ],
          correctId: "b",
          explanationCorrect:
            "`ProcessPoolExecutor` uses multiple CPU cores and bypasses Python's GIL for CPU-bound work.",
          explanationWrong:
            "`asyncio` helps with I/O waiting; heavy CPU work needs `multiprocessing`.",
          explanationCorrectHinglish:
            "Bilkul sahi! Image resizing CPU-bound hai—`ProcessPoolExecutor` multi-core CPU use karta hai.",
          explanationWrongHinglish:
            "Heavy CPU calculation ke liye `multiprocessing` / `ProcessPoolExecutor` chahiye!",
        },
      },
      {
        slug: "python-testing-logging-packaging",
        title: "Testing (`pytest`), Structured Logging & Packaging",
        readTime: "7 min",
        difficulty: "Advanced",
        type: "Interactive",
        summary:
          "Graduate from `print()` debugging to `logging`, write isolated unit tests, and structure real packages with `pyproject.toml`.",
        keyTakeaways: [
          "Replace `print()` in services with `logging` (`INFO`, `WARNING`, `ERROR`).",
          "Test happy paths + edge cases (`0`, `None`, errors) with `pytest` / `unittest`.",
          "Isolate packages in `.venv` / `uv` + `pyproject.toml`.",
        ],
        explain: {
          en: {
            definition:
              "Production readiness combines structured `logging` (searchable leveled events), automated `pytest`/`unittest` suites, isolated `.venv` environments, and `pyproject.toml` dependency specs.",
            whyCreated:
              "`print()` disappears without severity or timestamps, manual click-testing breaks old features silently, and missing `pyproject.toml` causes 'works on my machine' dependency hell.",
            summary:
              "Production code isn't done when it works once on your laptop—it needs automated tests, structured `logging`, and reproducible `pyproject.toml` packaging.",
            humanGuide: [
              "In real engineering teams, code is only considered complete when automated tests verify happy paths + edge cases (`0`, `None`, invalid inputs) and structured `logging` records runtime events cleanly.",
              "Replace `print()` with `logging.getLogger(__name__)` so logs carry timestamps and severity (`INFO`/`WARNING`/`ERROR`), and lock dependencies in `pyproject.toml` inside an isolated `.venv`.",
            ],
            lineByLine: [
              { code: `logging.getLogger("billing")`, meaning: "Creates a named logger so logs show which module emitted the event." },
              { code: `logger.warning("Invalid...", pct)`, meaning: "Logs structured warning without crashing or using `print()`." },
              { code: `with self.assertRaises(ValueError):`, meaning: "Verifies that invalid discount inputs fail loudly as expected." },
            ],
            productionUseCase: {
              title: "CI/CD Pipelines (GitHub Actions) & Observability",
              scenario: "Before every deploy, GitHub Actions runs `pytest` + `ruff` + `mypy`; in production, structured JSON logs stream into Datadog/CloudWatch so on-call engineers spot bugs in seconds.",
              snippet: `# .github/workflows/ci.yml\n- run: pytest -q --maxfail=1`,
            },
            commonMistakes: [
              {
                wrong: `print("ERROR: user failed", user_id)`,
                right: `logger.error("Checkout failed", extra={"user_id": user_id})`,
                why: "`print()` has no log levels, timestamps, or JSON structure, making production debugging painful.",
              },
            ],
            miniTask: "Add a third test method `test_zero_discount` asserting `apply_discount(500, 0) == 500.0`.",
            keyTakeaways: [
              "Use `logging` instead of `print()` in production.",
              "Write fast, isolated unit tests in CI.",
              "Use `.venv` + `pyproject.toml` for reproducible builds.",
            ],
          },
          hinglish: {
            definition:
              "Production engineering mein leveled `logging`, automated `pytest`/`unittest` suites, aur `.venv` + `pyproject.toml` packaging milkar code ko reliable aur reproducible banate hain.",
            whyCreated:
              "`print()` mein severity/timestamp nahi hota, manual testing purane bugs miss karti hai, aur bina `pyproject.toml` ke 'mere laptop par chalta hai' dependency bugs aate hain—isliye yeh standards bane.",
            summary:
              "Production code mein `print()` ki jagah `logging`, automated unit tests (`pytest`/`unittest`), aur `.venv` + `pyproject.toml` zaroori hai.",
            humanGuide: [
              "Real companies mein code tab complete maana jata hai jab `pytest`/`unittest` ke automated tests happy path + edge cases (`0`, negative, invalid inputs) verify karein aur `logging` timestamps ke saath errors record kare.",
              "`print()` ki jagah `logging.getLogger(__name__)` lagao aur dependencies ko `.venv` + `pyproject.toml` mein lock rakho taaki har server par exact same version chale.",
            ],
            lineByLine: [
              { code: `logging.getLogger("billing")`, meaning: "Module-specific logger banata hai taaki log mein source dikhe." },
              { code: `logger.warning("Invalid...", pct)`, meaning: "Production log level (`WARNING`) ke saath message record karta hai." },
              { code: `with self.assertRaises(ValueError):`, meaning: "Test karta hai ki galat input par function sahi error raise kare." },
            ],
            productionUseCase: {
              title: "GitHub Actions CI/CD & Cloud Logs",
              scenario: "Har code push par CI pipeline `pytest` chalati hai taaki purana code na toote, aur production mein `logging` logs ko CloudWatch/Datadog mein bhejta hai.",
              snippet: `# .github/workflows/ci.yml\n- run: pytest -q --maxfail=1`,
            },
            commonMistakes: [
              {
                wrong: `print("ERROR: user failed", user_id)`,
                right: `logger.error("Checkout failed user=%s", user_id)`,
                why: "`print()` mein na severity level hota hai na timestamp—production servers par filter karna mushkil hota hai.",
              },
            ],
            miniTask: "`TestBilling` mein ek teesra test `test_zero_discount` add karo jo `apply_discount(500, 0) == 500.0` check kare.",
            keyTakeaways: [
              "Services mein `print()` nahi, `logging` lagao.",
              "Edge cases + error cases par automated tests likho.",
              "`.venv` aur `pyproject.toml` se builds reproducible bante hain.",
            ],
          },
        },
        codeExample: `import logging\nimport unittest\n\nlogging.basicConfig(level=logging.INFO, format="%(levelname)s:%(name)s:%(message)s")\nlogger = logging.getLogger("billing")\n\ndef apply_discount(price: float, pct: float) -> float:\n    if not 0 <= pct <= 100:\n        logger.warning("Invalid discount pct=%s", pct)\n        raise ValueError("Discount must be 0..100")\n    return round(price * (1 - pct / 100), 2)\n\nclass TestBilling(unittest.TestCase):\n    def test_valid(self):\n        self.assertEqual(apply_discount(1000, 15), 850.0)\n    def test_invalid_raises(self):\n        with self.assertRaises(ValueError):\n            apply_discount(1000, 150)\n\nsuite = unittest.defaultTestLoader.loadTestsFromTestCase(TestBilling)\nres = unittest.TextTestRunner(verbosity=2).run(suite)\nprint("All passed:", res.wasSuccessful())`,
        quiz: {
          prompt: "Quick Check: Why prefer `logging` over `print()` in production?",
          code: `logger.error("Payment failed for order=%s", order_id)`,
          options: [
            { id: "a", label: "print() does not work in Python 3" },
            {
              id: "b",
              label:
                "logging gives severity levels, timestamps, and configurable outputs",
            },
            { id: "c", label: "logging automatically fixes exceptions" },
            { id: "d", label: "logging encrypts stdout" },
          ],
          correctId: "b",
          explanationCorrect:
            "`logging` provides severity filtering, timestamps, and routing to files or log aggregators.",
          explanationWrong:
            "`print()` dumps plain text; `logging` provides levels, timestamps, and routing.",
          explanationCorrectHinglish:
            "Bilkul sahi! `logging` aapko severity levels, timestamps aur log routing deta hai.",
          explanationWrongHinglish:
            "Production mein levels aur timestamps ke liye `logging` use hota hai!",
        },
      },
    ],
  },
];
