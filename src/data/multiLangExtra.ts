import type { LessonItem } from "@/data/types";

export const EXTRA_JS_LESSONS: LessonItem[] = [
  {
    slug: "js-fetch-error-handling",
    title: "`fetch()` API, `try/catch` & Timeout Safety",
    readTime: "6 min",
    difficulty: "Intermediate",
    type: "Interactive",
    codeLanguage: "javascript",
    summary:
      "Fetch backend APIs safely: always check `res.ok`, handle network errors with `try/catch`, and cancel slow requests with `AbortController`.",
    keyTakeaways: [
      "`fetch()` does NOT reject on HTTP 404 or 500—you MUST check `if (!res.ok)`!",
      "Always wrap `await fetch(...)` + `await res.json()` inside `try/catch/finally`.",
      "Use `AbortController` / `AbortSignal.timeout(5000)` so hung APIs don't freeze your UI.",
    ],
    explain: {
      en: {
        definition:
          "`fetch()` returns a Promise for HTTP network calls that only rejects on network failures (never 404/500), requiring explicit `res.ok`, `try/catch`, and `AbortController` timeouts.",
        whyCreated:
          "Unbounded HTTP requests hang UIs forever and silent `404`/`500` JSON responses break `.json()` parsing—explicit guards keep frontend and backend fetches resilient.",
        summary:
          "Calling `fetch(url)` is easy, but production apps always check `res.ok`, handle loading/error states, and enforce timeouts.",
        humanGuide: [
          "The #1 `fetch()` surprise in JavaScript: if your API returns HTTP `404 Not Found` or `500 Server Error`, `fetch()` resolves normally without throwing! Only a dropped network throws—so always write `if (!res.ok) throw new Error(...)`.",
          "Also protect users on slow mobile networks by attaching `AbortSignal.timeout(5000)` so a dead backend fails cleanly in 5 seconds instead of spinning forever.",
        ],
        lineByLine: [
          { code: `if (!res.ok) throw new Error(...)`, meaning: "Converts HTTP 4xx/5xx responses into catchable errors." },
          { code: `await res.json()`, meaning: "Parses the response body stream as JSON." },
          { code: `finally { setLoading(false); }`, meaning: "Always clears loading spinners whether the call passed or failed." },
        ],
        productionUseCase: {
          title: "React / Next.js API Client Wrapper",
          scenario: "Frontend teams wrap `fetch()` in a tiny `apiFetch()` helper that adds auth headers, checks `res.ok`, parses JSON errors, and enforces timeouts across the whole app.",
          snippet: `async function apiGet(url) {\n  const res = await fetch(url, { signal: AbortSignal.timeout(5000) });\n  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);\n  return res.json();\n}`,
        },
        commonMistakes: [
          {
            wrong: `const data = await (await fetch(url)).json();`,
            right: `const res = await fetch(url);\nif (!res.ok) throw new Error("Failed");`,
            why: "Without checking `res.ok`, a 500 HTML error page gets passed to `.json()` and crashes with `Unexpected token '<'`!",
          },
        ],
        miniTask: "Simulate a `404` status inside `mockFetch(404)` below and verify `catch` handles it cleanly.",
        keyTakeaways: [
          "Always check `if (!res.ok)` before calling `res.json()`.",
          "Use `try/catch/finally` for clean loading & error UI states.",
          "Attach timeouts (`AbortSignal.timeout`) on external requests.",
        ],
      },
      hinglish: {
        definition:
          "`fetch()` HTTP network calls karta hai jo sirf network error par fail hota hai (`404`/`500` par nahi!), isliye `if (!res.ok)`, `try/catch`, aur `AbortController` timeout zaroori hai.",
        whyCreated:
          "Bina timeout aur `res.ok` check ke slow APIs screen hang kar deti hain aur HTML `404` page par `res.json()` crash kar jata hai—safe API calls ke liye yeh production pattern bana.",
        summary:
          "`fetch()` call karna aasan hai, lekin production mein `if (!res.ok)` check karna, `try/catch` lagana, aur timeout set karna zaroori hai!",
        humanGuide: [
          "JavaScript `fetch()` ka sabse bada surprise: agar server `404` ya `500` error bheje tab bhi `fetch()` error throw nahi karta! Sirf internet katne par catch mein jata hai—isliye hamesha `if (!res.ok) throw new Error(...)` likho.",
          "Slow network par spinner hamesha ghoomta na rahe, iske liye `AbortSignal.timeout(5000)` se 5 second ka timeout lagate hain.",
        ],
        lineByLine: [
          { code: `if (!res.ok) throw new Error(...)`, meaning: "HTTP 404/500 responses ko catch block mein bhejta hai." },
          { code: `await res.json()`, meaning: "API response stream ko JS object mein parse karta hai." },
          { code: `finally { ... }`, meaning: "Success ho ya error, loading spinner hamesha band karta hai." },
        ],
        productionUseCase: {
          title: "Frontend Shared `apiFetch` Helper",
          scenario: "Har React/Next.js app mein ek central `apiGet()` function hota hai jo auth token lagata hai, `res.ok` check karta hai, aur timeout enforce karta hai.",
          snippet: `async function apiGet(url) {\n  const res = await fetch(url, { signal: AbortSignal.timeout(5000) });\n  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);\n  return res.json();\n}`,
        },
        commonMistakes: [
          {
            wrong: `const data = await (await fetch(url)).json();`,
            right: `const res = await fetch(url);\nif (!res.ok) throw new Error("Failed");`,
            why: "`res.ok` check kiye bina server ke 500 error page par `.json()` chalne se `Unexpected token` crash aata hai!",
          },
        ],
        miniTask: "Neeche `mockFetch(404)` call karke dekho ki error message kaise handle hota hai.",
        keyTakeaways: [
          "`.json()` se pehle hamesha `if (!res.ok)` check karo.",
          "Loading state band karne ke liye `finally` best hai.",
          "External calls par timeout zaroor lagao.",
        ],
      },
    },
    codeExample: `async function mockFetch(status) {\n  if (status >= 400) {\n    return { ok: false, status, json: async () => ({ error: "Not found" }) };\n  }\n  return { ok: true, status, json: async () => ({ user: "Aarav", plan: "pro" }) };\n}\n\nasync function loadUser(status) {\n  try {\n    const res = await mockFetch(status);\n    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);\n    const data = await res.json();\n    console.log("Loaded:", data);\n  } catch (err) {\n    console.log("Handled error safely:", err.message);\n  }\n}\n\nloadUser(200);\nloadUser(404);`,
    quiz: {
      prompt: "Quick Check: `fetch()` on HTTP 404",
      code: `// Server responds with HTTP 404 Not Found\nconst res = await fetch("/api/missing");\nconsole.log(res.ok);`,
      options: [
        { id: "a", label: "Throws an exception immediately before console.log" },
        { id: "b", label: "Logs `false` (fetch only rejects on network failure)" },
        { id: "c", label: "Logs `true`" },
        { id: "d", label: "Returns `null`" },
      ],
      correctId: "b",
      explanationCorrect:
        "`fetch()` resolves normally on 404/500 with `res.ok === false`—that's why you must check `if (!res.ok)` manually!",
      explanationWrong:
        "`fetch()` does NOT reject on HTTP error status codes; `res.ok` is simply `false`.",
      explanationCorrectHinglish:
        "Bilkul sahi! 404/500 par `fetch()` reject nahi karta—bas `res.ok` `false` hota hai, isliye manually check karna zaroori hai.",
      explanationWrongHinglish:
        "`fetch()` 404 par error throw nahi karta; `res.ok` `false` aata hai!",
    },
  },
  {
    slug: "js-modules-dom-events",
    title: "DOM Events, Delegation & ES Modules (`import`/`export`)",
    readTime: "5 min",
    difficulty: "Beginner",
    type: "Interactive",
    codeLanguage: "javascript",
    summary:
      "Handle clicks efficiently with Event Delegation (`e.target.closest`) and organize clean multi-file JS using ES Modules.",
    keyTakeaways: [
      "Attach ONE listener on a parent container (Event Delegation) instead of 500 listeners on every list item.",
      "Always call `e.preventDefault()` on form submit handlers to stop unwanted page reloads.",
      "Use named exports (`export function ...`) for utilities and clean tree-shaking.",
    ],
    explain: {
      en: {
        definition:
          "Event Delegation uses DOM event bubbling so one parent listener handles dynamic child clicks, while ES Modules (`import`/`export`) cleanly split JS across reusable files.",
        whyCreated:
          "Attaching hundreds of listeners per table row wasted RAM and missed newly added rows, while global `<script>` tags clashed—delegation + ES Modules solved both cleanly.",
        summary:
          "Event delegation keeps dynamic UIs fast with one parent listener, and ES Modules (`import`/`export`) keep large codebases modular and tree-shakeable.",
        humanGuide: [
          "Suppose you render a table of 500 rows. Attaching 500 separate `click` listeners wastes memory and breaks when new rows are added dynamically! Instead, attach ONE listener on the parent `<ul>` or `<table>` and use `e.target.closest('[data-id]')` to identify which row was clicked.",
          "For organizing code across files, ES Modules (`export function formatPrice(...)` + `import { formatPrice } from './utils.js'`) let bundlers like Vite/Next.js drop unused functions automatically.",
        ],
        productionUseCase: {
          title: "Analytics Click Tracking & Modular UI Libraries",
          scenario: "Analytics SDKs attach a single delegated click listener on `document` using `[data-track]` attributes instead of patching every button across the site.",
          snippet: `document.addEventListener("click", (e) => {\n  const btn = e.target.closest("[data-track]");\n  if (btn) sendEvent(btn.dataset.track);\n});`,
        },
        lineByLine: [
          { code: "const formatPrice = (inr) => `₹${inr.toLocaleString(\"en-IN\")}`;", meaning: "Modular pure helper formatting currency cleanly using Indian locale grouping." },
          { code: "items.find((item) => item.id === clickedId)", meaning: "Looks up the matching item record from the clicked ID." },
          { code: "found ? `Selected ${found.name} (...)` : \"None\"", meaning: "Safely handles non-matching IDs without throwing `TypeError`." },
        ],
        commonMistakes: [
          {
            wrong: "document.querySelectorAll('.row').forEach(r => r.onclick = ...);  // breaks for new dynamic rows!",
            right: "list.addEventListener('click', (e) => { const row = e.target.closest('.row'); ... });",
            why: "Individual listeners miss dynamically added rows and waste memory; one parent listener catches all bubbled clicks.",
          },
        ],
        miniTask:
          "Call `handleListClick(2, catalog)` and `handleListClick(99, catalog)` to test both hit and fallback paths.",
        keyTakeaways: [
          "Event bubbling lets one parent handler serve hundreds of child items.",
          "`e.preventDefault()` prevents default browser form reload.",
          "Prefer named ES module exports for clean refactoring.",
        ],
      },
      hinglish: {
        definition:
          "Event Delegation bubbling se ek parent par saare child clicks pakadta hai, aur ES Modules (`import`/`export`) code ko modular reusable files mein todte hain.",
        whyCreated:
          "Har table row par alag listener lagane se memory waste hoti thi aur dynamic elements miss hote the—fast UIs aur clean tree-shakeable apps ke liye delegation aur ES Modules aaye.",
        summary:
          "500 buttons par 500 listeners lagane ke bajaye parent par 1 Event Delegation listener lagao, aur files ko ES Modules (`import`/`export`) se clean rakho.",
        humanGuide: [
          "Socho ek table mein 500 rows hain. Har row par alag click listener lagane se RAM waste hoti hai aur nayi rows add hone par listener miss ho jata hai! Parent par 1 listener lagao aur `e.target.closest('[data-id]')` se clicked row pakad lo.",
          "Bade JS projects mein `export function` aur `import { ... } from '...'` use hota hai taaki Next.js/Vite unused code ko bundle se hata sake (tree-shaking).",
        ],
        productionUseCase: {
          title: "Global Analytics & Dynamic Tables",
          scenario: "Production websites par har button ko track karne ke liye `document` par ek hi delegated listener lagaya jata hai jo `data-track` attribute padh leta hai.",
          snippet: `document.addEventListener("click", (e) => {\n  const btn = e.target.closest("[data-track]");\n  if (btn) sendEvent(btn.dataset.track);\n});`,
        },
        lineByLine: [
          { code: "const formatPrice = (inr) => `₹${inr.toLocaleString(\"en-IN\")}`;", meaning: "Currency ko cleanly `₹1,499` format mein dikhane wala modular helper." },
          { code: "items.find((item) => item.id === clickedId)", meaning: "Clicked ID se catalog item dhoondha." },
          { code: "found ? `Selected ${found.name} (...)` : \"None\"", meaning: "ID na milne par safe `'None'` return kiya." },
        ],
        commonMistakes: [
          {
            wrong: "document.querySelectorAll('.row').forEach(r => r.onclick = ...);",
            right: "list.addEventListener('click', (e) => { const row = e.target.closest('.row'); ... });",
            why: "Nayi rows add hone par purane `.forEach` listeners kaam nahi karte; parent delegation hamesha chalta hai.",
          },
        ],
        miniTask:
          "`handleListClick(2, catalog)` aur `handleListClick(99, catalog)` add karke Run karo.",
        keyTakeaways: [
          "Event bubbling se 1 parent listener saare child clicks handle karta hai.",
          "Form submit par reload rokne ke liye `e.preventDefault()` lagao.",
          "Named exports tree-shaking aur refactor ko aasan banate hain.",
        ],
      },
    },
    codeExample: `// Simulating Event Delegation & Modular Helper\nconst formatPrice = (inr) => \`₹\${inr.toLocaleString("en-IN")}\`;\n\nfunction handleListClick(clickedId, items) {\n  const found = items.find((item) => item.id === clickedId);\n  return found ? \`Selected \${found.name} (\${formatPrice(found.price)})\` : "None";\n}\n\nconst catalog = [\n  { id: 1, name: "Pro Track", price: 1499 },\n  { id: 2, name: "DSA Sheet", price: 799 },\n];\nconsole.log(handleListClick(1, catalog));`,
    quiz: {
      prompt: "Quick Check: Advantage of Event Delegation",
      code: `parentList.addEventListener("click", (e) => {\n  const row = e.target.closest("li");\n});`,
      options: [
        { id: "a", label: "Disables CSS hover animations" },
        {
          id: "b",
          label: "Handles all existing & future child items with 1 single listener",
        },
        { id: "c", label: "Reloads the page on every click" },
        { id: "d", label: "Converts HTML into JSON" },
      ],
      correctId: "b",
      explanationCorrect:
        "Because click events bubble up to `parentList`, one listener handles hundreds of items—including dynamically added ones.",
      explanationWrong:
        "Event delegation uses bubbling so 1 parent listener covers all current and dynamically added child elements.",
      explanationCorrectHinglish:
        "Bilkul sahi! Event bubbling se ek hi parent listener saare purane aur naye child items ko handle kar leta hai.",
      explanationWrongHinglish:
        "Event delegation mein 1 parent listener se sabhi existing aur dynamic child items handle ho jate hain!",
    },
  },
];

export const EXTRA_JAVA_LESSONS: LessonItem[] = [
  {
    slug: "java-arrays-loops-strings",
    title: "Java Arrays, Enhanced Loops & `StringBuilder`",
    readTime: "6 min",
    difficulty: "Beginner",
    type: "Interactive",
    codeLanguage: "java",
    expectedOutput: `Sum: 100\nBuilt: 0-1-2-3-4`,
    summary:
      "Iterate cleanly with Java's enhanced `for-each` loop and use `StringBuilder` instead of `+` inside loops to avoid O(n²) string allocations.",
    keyTakeaways: [
      "Java arrays have fixed length (`arr.length`); use `ArrayList` when size changes.",
      "`String` is immutable in Java—looping with `s += x` creates O(n²) garbage objects.",
      "Use `StringBuilder` inside loops for O(n) string building.",
    ],
    explain: {
      en: {
        definition:
          "Java arrays store fixed-length sequences iterated cleanly via enhanced `for-each` loops, while `StringBuilder` builds mutable strings in O(n) instead of immutable `+`.",
        whyCreated:
          "Looping with immutable `String +=` creates O(n²) garbage allocations that stall JVM garbage collection—`StringBuilder` gives fast in-place character appending.",
        summary:
          "Java strings are immutable just like Python—building large strings in a loop with `+=` slows servers down, so production Java uses `StringBuilder`.",
        humanGuide: [
          "Every time you run `csv += row;` inside a 10,000-row loop in Java, the JVM allocates a brand-new `String` and copies every previous character! Switching to `StringBuilder sb = new StringBuilder(); sb.append(row);` drops runtime from seconds to milliseconds.",
        ],
        lineByLine: [
          { code: "for (int n : nums) sum += n;", meaning: "Enhanced for-each loop iterating cleanly over fixed-size array `nums`." },
          { code: "StringBuilder sb = new StringBuilder();", meaning: "Creates a single mutable character buffer instead of creating String copies per iteration." },
          { code: "sb.append(i);", meaning: "Appends in amortized O(1) time without reallocating the whole string." },
        ],
        productionUseCase: {
          title: "CSV Exports & Dynamic SQL/Log Formatting",
          scenario: "Backend batch jobs generating 50,000-line CSV reports use `StringBuilder` (or `BufferedWriter`) to avoid GC pressure and OutOfMemory pauses.",
          snippet: `StringBuilder csv = new StringBuilder("id,name\\n");\nfor (User u : users) csv.append(u.id()).append(',').append(u.name()).append('\\n');`,
        },
        commonMistakes: [
          {
            wrong: `String out = "";\nfor (int i = 0; i < 10000; i++) out += i;`,
            right: `StringBuilder sb = new StringBuilder();\nfor (int i = 0; i < 10000; i++) sb.append(i);`,
            why: "Repeated `+=` allocates 10,000 intermediate `String` objects on the JVM heap.",
          },
        ],
        miniTask: "Extend the `for` loop in `Main.java` to build `0-1-2-3-4-5-6`.",
        keyTakeaways: [
          "Use enhanced `for (int x : arr)` when you don't need the index.",
          "Always use `StringBuilder` for loop-based string concatenation.",
          "Use `Arrays.toString(arr)` when printing Java arrays.",
        ],
      },
      hinglish: {
        definition:
          "Java arrays fixed-size sequences hain jo enhanced `for-each` se cleanly iterate hote hain, aur `StringBuilder` loop mein O(n) fast string build karta hai.",
        whyCreated:
          "Immutable `String` ko loop mein `+=` se jodne par hazaaron waste objects bante the jo JVM slow kar dete the—isliye fast O(n) building ke liye `StringBuilder` bana.",
        summary:
          "Java mein `String` immutable hoti hai—loop mein `+=` karne se memory waste hoti hai, isliye production Java mein `StringBuilder` use hota hai.",
        humanGuide: [
          "Agar aap 10,000 lines ke loop mein `out += row` karoge, to JVM har step par nayi String banakar purana data copy karega! `StringBuilder` use karne se kaam O(n) milliseconds mein ho jata hai.",
        ],
        lineByLine: [
          { code: "for (int n : nums) sum += n;", meaning: "Enhanced `for-each` loop se bina index errors ke array elements sum kiye." },
          { code: "StringBuilder sb = new StringBuilder();", meaning: "Ek hi mutable string buffer banaya taaki loop mein garbage Strings na banein." },
          { code: "sb.append(i);", meaning: "Fast O(1) append operation." },
        ],
        productionUseCase: {
          title: "CSV Report Generation & Log Builders",
          scenario: "Java backend services mein 50,000 rows ki CSV ya dynamic JSON/log strings banane ke liye `StringBuilder` standard hai.",
          snippet: `StringBuilder csv = new StringBuilder("id,name\\n");\nfor (User u : users) csv.append(u.id()).append(',').append(u.name()).append('\\n');`,
        },
        commonMistakes: [
          {
            wrong: `String out = "";\nfor (int i = 0; i < 10000; i++) out += i;`,
            right: `StringBuilder sb = new StringBuilder();\nfor (int i = 0; i < 10000; i++) sb.append(i);`,
            why: "Loop mein `+=` lagane se 10,000 garbage strings heap par banti hain.",
          },
        ],
        miniTask: "`Main.java` mein loop `i < 7` tak badha kar output check karo.",
        keyTakeaways: [
          "Index nahi chahiye to `for (int x : arr)` use karo.",
          "Loop mein string jodne ke liye `StringBuilder` lagao.",
          "Array print karne ke liye `Arrays.toString(arr)` use karo.",
        ],
      },
    },
    codeExample: `public class Main {\n    public static void main(String[] args) {\n        int[] nums = {10, 20, 30, 40};\n        int sum = 0;\n        for (int n : nums) sum += n;\n        System.out.println("Sum: " + sum);\n\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < 5; i++) {\n            if (i > 0) sb.append("-");\n            sb.append(i);\n        }\n        System.out.println("Built: " + sb.toString());\n    }\n}`,
    quiz: {
      prompt: "Quick Check: Best class for building a string inside a large loop",
      code: `// Concatenating 50,000 tokens in Java`,
      options: [
        { id: "a", label: "String +=" },
        { id: "b", label: "StringBuilder.append()" },
        { id: "c", label: "int[]" },
        { id: "d", label: "Object.toString()" },
      ],
      correctId: "b",
      explanationCorrect:
        "`StringBuilder` mutates an internal char/byte buffer in O(n) total time.",
      explanationWrong:
        "`String +=` is O(n²); use `StringBuilder.append()` for O(n) performance.",
      explanationCorrectHinglish:
        "Bilkul sahi! `StringBuilder` internal buffer mutate karke O(n) mein string jodta hai.",
      explanationWrongHinglish:
        "Loop mein fast string building ke liye `StringBuilder.append()` lagta hai!",
    },
  },
  {
    slug: "java-interfaces-concurrency",
    title: "Interfaces, Lambdas & Thread-Safe Java",
    readTime: "6 min",
    difficulty: "Intermediate",
    type: "Interactive",
    codeLanguage: "java",
    expectedOutput: `Paid 499 via UPI\nThreads ready: true`,
    summary:
      "Decouple services using Java Interfaces + Lambdas and avoid race conditions with `ExecutorService` and `ConcurrentHashMap`.",
    keyTakeaways: [
      "Functional interfaces (1 abstract method) work cleanly with Java lambdas (`amount -> ...`).",
      "Never spawn raw `new Thread(...)` per request—use `ExecutorService` thread pools.",
      "Use `ConcurrentHashMap` or `AtomicInteger` when multiple threads share state.",
    ],
    explain: {
      en: {
        definition:
          "Java Interfaces define swappable behavior contracts (implemented concisely via Lambdas), while `ExecutorService` thread pools and `ConcurrentHashMap` make multithreading safe.",
        whyCreated:
          "Tight class coupling made testing impossible, spawning raw `new Thread()` exhausted OS RAM, and shared `HashMap` corrupted data—Interfaces + thread pools solve enterprise scale.",
        summary:
          "Enterprise Java (Spring Boot) relies heavily on Interfaces for clean dependency injection and Thread Pools (`ExecutorService`) for safe concurrency.",
        humanGuide: [
          "Coding against an `interface PaymentGateway` lets Spring Boot inject `RazorpayGateway` in production and `FakeGateway` in unit tests without changing your service class!",
          "For concurrency, creating 10,000 raw `new Thread()` objects crashes the JVM. Production Java uses fixed thread pools (`Executors.newFixedThreadPool(...)`) or Java 21 Virtual Threads (`Executors.newVirtualThreadPerTaskExecutor()`).",
        ],
        productionUseCase: {
          title: "Spring Boot Services & Payment Gateways",
          scenario: "Every Spring Boot `@Service` injects interfaces (`OrderRepository`, `PaymentClient`) so teams can swap databases or mock external APIs in CI tests.",
          snippet: `ExecutorService pool = Executors.newFixedThreadPool(8);\npool.submit(() -> sendInvoiceEmail(orderId));`,
        },
        lineByLine: [
          { code: "@FunctionalInterface interface PaymentGateway", meaning: "Single-abstract-method contract that any lambda can implement cleanly." },
          { code: "PaymentGateway upi = amt -> ...", meaning: "Implements `pay(int amount)` inline with a concise Java lambda." },
          { code: "AtomicInteger counter = new AtomicInteger(0);", meaning: "Lock-free thread-safe counter so concurrent threads never drop increments." },
        ],
        commonMistakes: [
          {
            wrong: "int count = 0;  // shared across threads -> lost updates (race condition)!",
            right: "AtomicInteger count = new AtomicInteger(0); count.incrementAndGet();",
            why: "`count++` is read-modify-write in 3 CPU steps; multiple threads overwrite each other without `AtomicInteger`.",
          },
        ],
        miniTask:
          "Add a `PaymentGateway card = amt -> \"Paid \" + amt + \" via Card\";` lambda and print `card.pay(999)`.",
        keyTakeaways: [
          "Program to interfaces (`PaymentGateway`) for testable services.",
          "Use `ExecutorService` thread pools instead of raw `new Thread()`.",
          "Protect shared counters with `AtomicInteger` or `ConcurrentHashMap`.",
        ],
      },
      hinglish: {
        definition:
          "Java Interfaces loose-coupled contracts banate hain (Lambdas ke saath), aur `ExecutorService` thread pools + `ConcurrentHashMap` multi-threaded apps ko safe rakhte hain.",
        whyCreated:
          "Har request par naya `new Thread()` JVM crash kar deta tha aur normal `HashMap` threads mein data corrupt karta tha—safe scale aur testing ke liye thread pools aur Interfaces bane.",
        summary:
          "Enterprise Java (Spring Boot) mein services ko Interfaces se loose-couple kiya jata hai aur concurrency ke liye `ExecutorService` thread pools use hote hain.",
        humanGuide: [
          "`interface PaymentGateway` par code likhne ka fayda: production mein `RazorpayGateway` chalega aur unit tests mein `FakeGateway`—bina service code badle!",
          "Har request par naya `new Thread()` banana server crash kar sakta hai; production mein `ExecutorService` thread pool (ya Java 21 Virtual Threads) use hota hai.",
        ],
        productionUseCase: {
          title: "Spring Boot Dependency Injection & Background Emails",
          scenario: "Order confirm hone ke baad email/SMS bhejne ka kaam `ExecutorService` thread pool par offload kiya jata hai taaki user ko turant HTTP 200 response mil jaye.",
          snippet: `ExecutorService pool = Executors.newFixedThreadPool(8);\npool.submit(() -> sendInvoiceEmail(orderId));`,
        },
        lineByLine: [
          { code: "@FunctionalInterface interface PaymentGateway", meaning: "Single-method interface jo Java lambda ke saath seamlessly kaam karta hai." },
          { code: "PaymentGateway upi = amt -> ...", meaning: "Lambda expression se bina extra class likhe `pay()` implement kiya." },
          { code: "AtomicInteger counter = new AtomicInteger(0);", meaning: "Thread-safe counter jo race conditions hone se rokta hai." },
        ],
        commonMistakes: [
          {
            wrong: "int count = 0;  // multiple threads ke beech race condition!",
            right: "AtomicInteger count = new AtomicInteger(0); count.incrementAndGet();",
            why: "Normal `count++` thread-safe nahi hota; concurrent increments miss ho jate hain.",
          },
        ],
        miniTask:
          "`PaymentGateway card = amt -> ...` lambda add karke `card.pay(999)` print karo.",
        keyTakeaways: [
          "Interfaces code ko modular aur easily testable banate hain.",
          "Raw `new Thread()` ke bajaye `ExecutorService` use karo.",
          "Shared maps/counters ke liye `ConcurrentHashMap` / `AtomicInteger` lo.",
        ],
      },
    },
    codeExample: `import java.util.concurrent.atomic.AtomicInteger;\n\npublic class Main {\n    @FunctionalInterface\n    interface PaymentGateway {\n        String pay(int amount);\n    }\n\n    public static void main(String[] args) {\n        PaymentGateway upi = amt -> "Paid " + amt + " via UPI";\n        System.out.println(upi.pay(499));\n\n        AtomicInteger counter = new AtomicInteger(0);\n        counter.incrementAndGet();\n        System.out.println("Threads ready: " + (counter.get() == 1));\n    }\n}`,
    quiz: {
      prompt: "Quick Check: Thread-safe map in Java",
      code: `// Multiple worker threads read and update a shared cache`,
      options: [
        { id: "a", label: "HashMap" },
        { id: "b", label: "ArrayList" },
        { id: "c", label: "ConcurrentHashMap" },
        { id: "d", label: "StringBuilder" },
      ],
      correctId: "c",
      explanationCorrect:
        "`ConcurrentHashMap` provides thread-safe concurrent reads and segmented writes without locking the whole map.",
      explanationWrong:
        "Standard `HashMap` is not thread-safe; use `ConcurrentHashMap` across threads.",
      explanationCorrectHinglish:
        "Bilkul sahi! Multiple threads ke beech shared map ke liye `ConcurrentHashMap` safe hai.",
      explanationWrongHinglish:
        "Normal `HashMap` multi-threading mein corrupt ho sakta hai—`ConcurrentHashMap` use karo!",
    },
  },
];

export const EXTRA_C_LESSONS: LessonItem[] = [
  {
    slug: "c-basics-loops-functions",
    title: "C Basics: Types, `printf`/`scanf`, Loops & Functions",
    readTime: "5 min",
    difficulty: "Beginner",
    type: "Interactive",
    codeLanguage: "c",
    expectedOutput: `1 2 3 4 5 \nFactorial(5) = 120`,
    summary:
      "Master C's static types (`int`, `double`, `char`), format specifiers (`%d`, `%f`, `%s`), `for`/`while` loops, and function prototypes.",
    keyTakeaways: [
      "Every C program starts at `int main(void)` and returns `0` on success.",
      "Match `printf`/`scanf` format specifiers (`%d` int, `%ld` long, `%f` float/double, `%s` string).",
      "C passes function arguments by value (copies) unless you pass a pointer (`&x`).",
    ],
    explain: {
      en: {
        definition:
          "C's core building blocks are explicit fixed-width types, typed format I/O (`printf`/`scanf`), structured `for`/`while` loops, and declared functions.",
        whyCreated:
          "C was invented to build the Unix OS cleanly with portable high-level syntax while retaining exact control over hardware bytes, CPU registers, and zero runtime overhead.",
        summary:
          "C is close to the hardware—every variable has an exact byte size and type, and functions receive copies unless you pass `&address`.",
        humanGuide: [
          "Unlike Python, C compiles straight to native machine CPU instructions—making it blazing fast for operating systems, embedded microcontrollers, and database engines (Redis, SQLite, PostgreSQL are all written in C!).",
          "Remember two strict rules: declare functions (or prototypes) before calling them, and match format specifiers (`%d` for `int`, `%.2f` for floats) or `printf` will print garbage.",
        ],
        productionUseCase: {
          title: "Embedded Firmware, Redis & SQLite Engines",
          scenario: "Almost every high-speed database core (SQLite, Redis, Nginx) and IoT microcontroller firmware runs in C because you control exact memory layout and zero runtime GC overhead.",
          snippet: `// Fast O(n) checksum loop in firmware\nuint32_t sum = 0;\nfor (size_t i = 0; i < len; i++) sum += buf[i];`,
        },
        lineByLine: [
          { code: "long factorial(int n)", meaning: "Typed C function returning a `long` integer (must be declared above `main`)." },
          { code: "long res = 1;", meaning: "Explicitly initialized local variable (`C` never zero-initializes stack vars!)." },
          { code: 'printf("\\nFactorial(5) = %ld\\n", factorial(5));', meaning: "Uses `%ld` format specifier matching `long` return type." },
        ],
        commonMistakes: [
          {
            wrong: "int total; for (int i = 0; i < 5; i++) total += i;  // uninitialized garbage!",
            right: "int total = 0;",
            why: "Uninitialized C stack locals contain leftover random RAM bytes, causing unpredictable totals.",
          },
        ],
        miniTask:
          "Compute `factorial(10)` and see how `long` avoids overflow on `3628800`.",
        keyTakeaways: [
          "Always initialize local variables (`int sum = 0;`)—uninitialized C locals hold random stack garbage!",
          "Return `0` from `main()` to signal success to the OS.",
          "Compile with warnings enabled (`gcc -Wall -Wextra`) to catch bugs early.",
        ],
      },
      hinglish: {
        definition:
          "C fixed-size primitive types, `printf`/`scanf` typed I/O, loops aur pass-by-value functions par based system programming language hai.",
        whyCreated:
          "Unix OS aur embedded drivers likhne ke liye assembly se aasan lekin hardware jitni fast language chahiye thi—isliye memory aur CPU par poora control dene ke liye C bani.",
        summary:
          "C seedha hardware ke paas chalti hai—har variable ka fixed size hota hai, aur local variables ko hamesha initialize (`int sum = 0;`) karna zaroori hai!",
        humanGuide: [
          "Python/JS ke muqable C seedha machine code mein compile hoti hai—isliye Operating Systems, IoT firmware, aur SQLite/Redis/Nginx jaise fast engines C mein likhe jate hain.",
          "2 zaroori rules: (1) Local variable ko bina value diye (`int sum;`) kabhi use mat karo warna usme purana garbage number aa jayega; (2) `printf`/`scanf` mein `%d`, `%f`, `%s` sahi match karo.",
        ],
        productionUseCase: {
          title: "OS Kernels, IoT & Database Cores (SQLite/Redis)",
          scenario: "Jahan millisecond latency aur micro-kilobyte RAM matter karti hai (IoT sensors, routers, database engines), wahan C language sabse pehli pasand hoti hai.",
          snippet: `// Fast O(n) checksum loop in firmware\nint sum = 0;\nfor (int i = 0; i < len; i++) sum += buf[i];`,
        },
        lineByLine: [
          { code: "long factorial(int n)", meaning: "Typed function jo `long` return karta hai (`main()` ke upar define hai)." },
          { code: "long res = 1;", meaning: "Explicitly `1` se initialize kiya taaki garbage value na rahe." },
          { code: 'printf("\\nFactorial(5) = %ld\\n", factorial(5));', meaning: "`long` ke liye sahi `%ld` format specifier lagaya." },
        ],
        commonMistakes: [
          {
            wrong: "int total; total += 5;  // bina initialize kiye use karna!",
            right: "int total = 0; total += 5;",
            why: "C mein local variable ko bina initialize kiye padhne par random garbage value aati hai.",
          },
        ],
        miniTask:
          "`factorial(10)` call karke Run karo aur dekho `3628800` sahi print hota hai.",
        keyTakeaways: [
          "Variables ko hamesha initialize karo (`int sum = 0;`).",
          "`main()` se `return 0;` OS ko success batata hai.",
          "`gcc -Wall -Wextra` se compile karke bugs pehle pakdo.",
        ],
      },
    },
    codeExample: `#include <stdio.h>\n\nlong factorial(int n) {\n    long res = 1;\n    for (int i = 2; i <= n; i++) res *= i;\n    return res;\n}\n\nint main() {\n    for (int i = 1; i <= 5; i++) printf("%d ", i);\n    printf("\\nFactorial(5) = %ld\\n", factorial(5));\n    return 0;\n}`,
    quiz: {
      prompt: "Quick Check: Uninitialized local variable in C",
      code: `int main() {\n    int x;\n    printf("%d", x);\n}`,
      options: [
        { id: "a", label: "Guaranteed to print 0" },
        { id: "b", label: "Prints unpredictable garbage / Undefined Behavior" },
        { id: "c", label: "Prints null" },
        { id: "d", label: "Prints 1" },
      ],
      correctId: "b",
      explanationCorrect:
        "C does not zero-initialize local stack variables automatically—always write `int x = 0;`!",
      explanationWrong:
        "Uninitialized local stack variables in C hold whatever leftover bytes were on the stack (Undefined Behavior).",
      explanationCorrectHinglish:
        "Bilkul sahi! C mein local variables apne aap 0 nahi hote—unme garbage value rehti hai (`int x = 0;` likhna zaroori hai).",
      explanationWrongHinglish:
        "C local variable ko 0 nahi karta—bina initialize kiye padhne par garbage / undefined behavior aata hai!",
    },
  },
  {
    slug: "c-strings-file-io",
    title: "C Strings (`'\\0'` Null Terminator) & File I/O",
    readTime: "6 min",
    difficulty: "Intermediate",
    type: "Interactive",
    codeLanguage: "c",
    expectedOutput: `Len: 10 | Greeting: CodeVisual`,
    summary:
      "Understand how C strings end with `'\\0'`, avoid buffer overflows (`fgets`/`snprintf` over `gets`/`strcpy`), and read files safely with `fopen`/`fclose`.",
    keyTakeaways: [
      "A C string is a `char` array ending with `'\\0'` (needs `len + 1` bytes!).",
      "NEVER use `gets()` or unsafe `strcpy()`—use `fgets()` and `snprintf()` with explicit buffer size.",
      "Always check `FILE *f = fopen(...)` for `NULL` and call `fclose(f)`.",
    ],
    explain: {
      en: {
        definition:
          "A C string is a `char` array terminated by `'\\0'` (null byte), safely formatted and read using size-bounded functions (`snprintf`, `fgets`) and `FILE*` streams.",
        whyCreated:
          "Early C had no string object, storing length implicitly via `'\\0'`; unbounded `gets`/`strcpy` caused catastrophic buffer overflows—bounded `snprintf`/`fgets` prevent exploits.",
        summary:
          "C has no built-in `String` type—strings are just `char[]` arrays ending at `'\\0'`, so sizing buffers (`len + 1`) prevents deadly buffer overflows.",
        humanGuide: [
          "Forgetting space for the trailing `'\\0'` byte (e.g., fitting `'hello'` into `char s[5]`) causes C's `strlen`/`printf` to keep reading random memory past the array! Always allocate `len + 1` bytes.",
          "In security-critical C code, functions like `gets()` and unbounded `strcpy()` are banned because hackers overflow buffers with long inputs—always use bounded `snprintf(buf, sizeof(buf), ...)` and `fgets(buf, sizeof(buf), fp)`.",
        ],
        productionUseCase: {
          title: "Security-Safe Network Parsers & System Tools",
          scenario: "Using bounded `snprintf` and `fgets` instead of `sprintf`/`gets` prevents classic CVEs and stack-smashing vulnerabilities in C servers and CLI utilities.",
          snippet: `char msg[64];\nsnprintf(msg, sizeof(msg), "user=%s", username);  // never overflows!`,
        },
        lineByLine: [
          { code: "char brand[32];", meaning: "Allocates a 32-byte fixed stack buffer (holds up to 31 chars + `'\\0'`)." },
          { code: 'snprintf(brand, sizeof(brand), "%s", "CodeVisual");', meaning: "Safely formats at most `sizeof(brand) - 1` characters and guarantees `'\\0'` termination." },
          { code: "strlen(brand)", meaning: "Scans bytes until `'\\0'` (`10`), NOT counting `'\\0'` itself." },
        ],
        commonMistakes: [
          {
            wrong: "char s[5] = \"hello\";  // no room left for '\\0' terminator!",
            right: "char s[6] = \"hello\";  // 5 chars + 1 '\\0' terminator",
            why: "Without `'\\0'`, `strlen` and `printf(\"%s\")` keep reading past `s` into adjacent memory!",
          },
        ],
        miniTask:
          "Append `' Pro'` cleanly via `snprintf(brand, sizeof(brand), \"%s Pro\", \"CodeVisual\");` and inspect the new `strlen`.",
        keyTakeaways: [
          "Strings need `length + 1` bytes for the trailing `'\\0'`.",
          "Prefer `snprintf` / `fgets` over `sprintf` / `gets`.",
          "Always verify `fopen(...) != NULL` before reading.",
        ],
      },
      hinglish: {
        definition:
          "C string ek `char[]` array hai jiske end mein `'\\0'` null byte hota hai, aur safe I/O ke liye size-bounded `snprintf`/`fgets` aur `fopen`/`fclose` use hote hain.",
        whyCreated:
          "C mein built-in string object na hone se `'\\0'` marker rakha gaya, aur purane `gets`/`strcpy` ke buffer-overflow security bugs rokne ke liye `snprintf`/`fgets` banaye gaye.",
        summary:
          "C mein alag `String` type nahi hota—strings bas `char[]` arrays hote hain jo `'\\0'` par khatam hote hain, isliye buffer size hamesha `len + 1` aur safe functions (`snprintf`/`fgets`) use karne chahiye.",
        humanGuide: [
          "Agar `'hello'` (5 letters) ko `char s[5]` mein rakhoge to `'\\0'` ke liye jagah nahi bachegi aur `printf` aage ki random memory padhne lagega! Hamesha 1 extra byte `'\\0'` ke liye rakho.",
          "Security-safe C code mein `gets()` aur `strcpy()` ke bajaye hamesha size-limited `fgets()` aur `snprintf(buf, sizeof(buf), ...)` use karte hain taaki buffer overflow na ho.",
        ],
        productionUseCase: {
          title: "Buffer-Overflow Safe System Utilities",
          scenario: "Linux tools aur C servers mein `snprintf(buf, sizeof(buf), ...)` lagakar hackers ke buffer-overflow attacks ko roka jata hai.",
          snippet: `char msg[64];\nsnprintf(msg, sizeof(msg), "user=%s", username);  // safe!`,
        },
        lineByLine: [
          { code: "char brand[32];", meaning: "32 bytes ka stack buffer (31 chars + `'\\0'` ke liye safe)." },
          { code: 'snprintf(brand, sizeof(brand), "%s", "CodeVisual");', meaning: "Buffer size limit ke andar safely format karke aakhir mein `'\\0'` lagata hai." },
          { code: "strlen(brand)", meaning: "`'\\0'` se pehle tak characters ginta hai (`10`)." },
        ],
        commonMistakes: [
          {
            wrong: "char s[5] = \"hello\";  // '\\0' ke liye jagah nahi bachi!",
            right: "char s[6] = \"hello\";  // 5 letters + 1 null byte",
            why: "`'\\0'` missing hone par `printf` aage ki memory padh kar crash ya garbage output deta hai.",
          },
        ],
        miniTask:
          "`snprintf` mein `\"CodeVisual Pro\"` pass karke nayi `strlen` check karo.",
        keyTakeaways: [
          "`'\\0'` null terminator ke liye `len + 1` bytes rakho.",
          "Bounded functions (`snprintf`, `fgets`) hi use karo.",
          "`fopen` NULL check aur `fclose` mat bhoolo.",
        ],
      },
    },
    codeExample: `#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char brand[32];\n    snprintf(brand, sizeof(brand), "%s", "CodeVisual");\n    printf("Len: %zu | Greeting: %s\\n", strlen(brand), brand);\n    return 0;\n}`,
    quiz: {
      prompt: "Quick Check: Minimum array size to hold `\"Python\"` in C",
      code: `char lang[???] = "Python";`,
      options: [
        { id: "a", label: "5" },
        { id: "b", label: "6" },
        { id: "c", label: "7 (6 letters + '\\0')" },
        { id: "d", label: "12" },
      ],
      correctId: "c",
      explanationCorrect:
        "`\"Python\"` has 6 characters plus 1 trailing `'\\0'` null terminator = 7 bytes minimum.",
      explanationWrong:
        "Don't forget the hidden `'\\0'` terminator byte at the end of every C string (`6 + 1 = 7`).",
      explanationCorrectHinglish:
        "Bilkul sahi! 6 letters + 1 aakhri `'\\0'` null byte = minimum 7 size chahiye.",
      explanationWrongHinglish:
        "Har C string ke end mein `'\\0'` hota hai, isliye `6 + 1 = 7` size lagti hai!",
    },
  },
];

export const EXTRA_CPP_LESSONS: LessonItem[] = [
  {
    slug: "cpp-oop-raii-smart-pointers",
    title: "C++ OOP, RAII & Smart Pointers (`unique_ptr`)",
    readTime: "6 min",
    difficulty: "Intermediate",
    type: "Interactive",
    codeLanguage: "cpp",
    expectedOutput: `Order #101 | Total: 499\nAuto-cleaned via RAII!`,
    summary:
      "Never write raw `new` / `delete` in modern C++—use stack objects, `std::unique_ptr`, and RAII destructors for zero memory leaks.",
    keyTakeaways: [
      "RAII ties resource lifetime (memory, files, locks) to object scope—destructors auto-clean on exit.",
      "Use `std::make_unique<T>(...)` instead of raw `new` / `delete`.",
      "Prefer `struct` for plain public data and `class` when encapsulating invariants.",
    ],
    explain: {
      en: {
        definition:
          "RAII binds resource cleanup to C++ object lifetimes via destructors, and `std::unique_ptr` owns heap objects exclusively and frees them automatically on scope exit.",
        whyCreated:
          "Manual `new`/`delete` leaked memory whenever exceptions or early returns occurred—RAII + smart pointers guarantee zero memory leaks without garbage collector pauses.",
        summary:
          "Modern C++ eliminates memory leaks with RAII and smart pointers (`std::unique_ptr`)—when an object leaves scope, its destructor cleans up automatically.",
        humanGuide: [
          "Old C++ tutorials taught `MyObj* p = new MyObj(); ... delete p;`—and if an early `return` or exception happened in between, `delete p` never ran (memory leak!).",
          "Modern C++ solves this cleanly: wrap heap objects in `auto p = std::make_unique<Order>(101, 499);`. Even if an exception throws, `unique_ptr`'s destructor deletes it automatically when the function exits!",
        ],
        productionUseCase: {
          title: "Game Engines, HFT Trading & Robotics",
          scenario: "Unreal Engine, Chromium, and low-latency trading engines use RAII (`std::lock_guard`, `std::unique_ptr`) so mutexes unlock and memory frees deterministically without garbage-collector pauses.",
          snippet: `auto order = std::make_unique<Order>(101, 499);\n// No delete needed—auto-freed at end of scope!`,
        },
        lineByLine: [
          { code: "~Order() { cout << ...; }", meaning: "Destructor that executes deterministically when `ord` leaves scope." },
          { code: "auto ord = make_unique<Order>(101, 499);", meaning: "Allocates `Order` wrapped in `unique_ptr`—auto-deleted even on exceptions." },
          { code: "ord->id, ord->total", meaning: "Accesses members through the smart pointer using `->`." },
        ],
        commonMistakes: [
          {
            wrong: "Order* ord = new Order(101, 499); if (err) return 1; delete ord;",
            right: "auto ord = std::make_unique<Order>(101, 499);",
            why: "Early returns or exceptions skip raw `delete`, causing memory leaks; `unique_ptr` always cleans up.",
          },
        ],
        miniTask:
          "Create another `Order` inside a nested `{ auto inner = make_unique<Order>(102, 299); }` block and watch the exact order destructors fire!",
        keyTakeaways: [
          "Avoid raw `new` and `delete` in application code.",
          "Use `std::make_unique` for single ownership and `std::make_shared` when shared.",
          "Destructors (`~ClassName()`) run deterministically on scope exit.",
        ],
      },
      hinglish: {
        definition:
          "RAII resource cleanup ko object ke scope lifetime se baandhta hai, aur `std::unique_ptr` scope exit par heap memory destructors se apne aap free kar deta hai.",
        whyCreated:
          "Early return ya exception par manual `new`/`delete` memory leak kar deta tha—bina Garbage Collector lagaye deterministic cleanup ke liye RAII aur smart pointers bane.",
        summary:
          "Modern C++ mein raw `new` / `delete` nahi likhte—RAII aur `std::unique_ptr` scope khatam hote hi memory khud free kar dete hain!",
        humanGuide: [
          "Purani C++ mein `new` ke baad beech mein `return` ya exception aane par `delete` chhoot jata tha (memory leak!).",
          "Modern C++ mein `auto p = std::make_unique<Order>(101, 499);` use karo—function khatam hote hi `unique_ptr` ka destructor memory apne aap clean kar deta hai!",
        ],
        productionUseCase: {
          title: "Game Engines & Ultra-Low-Latency Backends",
          scenario: "Game engines aur trading systems mein RAII (`unique_ptr`, `lock_guard`) se zero GC pause aur deterministic cleanup milta hai.",
          snippet: `auto order = std::make_unique<Order>(101, 499);\n// Scope ke end par khud free!`,
        },
        lineByLine: [
          { code: "~Order() { cout << ...; }", meaning: "Destructor jo `ord` scope se bahar jate hi khud chalta hai." },
          { code: "auto ord = make_unique<Order>(101, 499);", meaning: "Smart pointer ownership—`delete` likhne ki zaroorat khatam." },
          { code: "ord->id, ord->total", meaning: "Arrow operator (`->`) se object members read kiye." },
        ],
        commonMistakes: [
          {
            wrong: "Order* p = new Order(101, 499); if (fail) return; delete p;",
            right: "auto p = std::make_unique<Order>(101, 499);",
            why: "Early return par raw `delete` miss hokar memory leak karta hai; `unique_ptr` khud free karta hai.",
          },
        ],
        miniTask:
          "Ek nested `{ auto tmp = make_unique<Order>(102, 250); }` block banakar dekho `~Order()` kab print hota hai.",
        keyTakeaways: [
          "Application code mein raw `new`/`delete` avoid karo.",
          "Single ownership ke liye `std::make_unique` best hai.",
          "Destructors scope exit par automatically chalte hain.",
        ],
      },
    },
    codeExample: `#include <iostream>\n#include <memory>\nusing namespace std;\n\nstruct Order {\n    int id;\n    int total;\n    Order(int i, int t) : id(i), total(t) {}\n    ~Order() { cout << "Auto-cleaned via RAII!\\n"; }\n};\n\nint main() {\n    auto ord = make_unique<Order>(101, 499);\n    cout << "Order #" << ord->id << " | Total: " << ord->total << "\\n";\n    return 0;\n}`,
    quiz: {
      prompt: "Quick Check: Smart pointer for exclusive single ownership",
      code: `// Preferred modern C++ heap allocation`,
      options: [
        { id: "a", label: "Order* o = (Order*)malloc(sizeof(Order));" },
        { id: "b", label: "auto o = std::make_unique<Order>(101, 499);" },
        { id: "c", label: "Order* o = new Order(101, 499);" },
        { id: "d", label: "int o = 101;" },
      ],
      correctId: "b",
      explanationCorrect:
        "`std::make_unique` gives exception-safe exclusive ownership with automatic RAII cleanup.",
      explanationWrong:
        "Use `std::make_unique<T>(...)` instead of raw `new` or `malloc` in modern C++.",
      explanationCorrectHinglish:
        "Bilkul sahi! `std::make_unique` modern C++ mein safe aur leak-free ownership deta hai.",
      explanationWrongHinglish:
        "Modern C++ mein raw `new`/`malloc` ki jagah `std::make_unique` use hota hai!",
    },
  },
  {
    slug: "cpp-stl-stack-queue-pq",
    title: "STL `stack`, `queue`, `priority_queue` & `set`",
    readTime: "6 min",
    difficulty: "Intermediate",
    type: "Interactive",
    codeLanguage: "cpp",
    expectedOutput: `Max Heap Top: 50\nQueue Front: 10\nUnique Count: 3`,
    summary:
      "Master C++ STL containers for interviews & systems: `priority_queue` (max/min heap), `queue` (BFS), `stack` (LIFO), and `set` (sorted O(log n)).",
    keyTakeaways: [
      "`priority_queue<int>` is a MAX-heap by default (use `greater<int>` for min-heap!).",
      "`queue::pop()` returns `void` in C++—always read `.front()` BEFORE calling `.pop()`!",
      "Use `unordered_set` for O(1) lookup, `set` when sorted order / `lower_bound` is needed.",
    ],
    explain: {
      en: {
        definition:
          "C++ STL containers `stack` (LIFO), `queue` (FIFO), `priority_queue` (O(log n) Max/Min Heap), and `set` (sorted unique BST) provide ready-made algorithmic structures.",
        whyCreated:
          "Writing heaps, balanced BSTs, and queues manually for every scheduling or graph algorithm caused bugs; STL adapters ship optimal O(1)/O(log n) implementations.",
        summary:
          "Knowing `priority_queue` (max vs min heap), `queue`, and `set` gives you ready-made O(1)/O(log n) building blocks for almost every DSA problem.",
        humanGuide: [
          "Two classic C++ STL gotchas: (1) `priority_queue<int>` pops the LARGEST element first (opposite of Python's `heapq`!); for a min-heap write `priority_queue<int, vector<int>, greater<int>> pq;`. (2) `.pop()` returns `void`—read `.top()` or `.front()` first, then `.pop()`!",
        ],
        productionUseCase: {
          title: "Job Schedulers & Shortest Path Routing",
          scenario: "Map navigation engines (Dijkstra) and OS task schedulers use `priority_queue` to always grab the highest-priority task or shortest route in O(log n).",
          snippet: `priority_queue<int, vector<int>, greater<int>> minHeap;\nminHeap.push(20); minHeap.push(5); // top() == 5`,
        },
        lineByLine: [
          { code: "priority_queue<int> pq; pq.top()", meaning: "Max-Heap by default—`pq.top()` returns the largest number (`50`) in O(1)." },
          { code: "queue<int> q; q.front()", meaning: "FIFO queue—always reads front before calling `.pop()`." },
          { code: "set<int> s = {3, 1, 3, 2};", meaning: "Ordered balanced BST storing only unique values `{1, 2, 3}`." },
        ],
        commonMistakes: [
          {
            wrong: "int val = q.pop();  // Compile error! C++ pop() returns void.",
            right: "int val = q.front(); q.pop();",
            why: "STL containers separate element reading (`.front()` / `.top()`) from removal (`.pop()`) for exception safety.",
          },
        ],
        miniTask:
          "Change `priority_queue<int>` to `priority_queue<int, vector<int>, greater<int>>` and see `.top()` switch from `50` to `15`!",
        keyTakeaways: [
          "`priority_queue<int>` = Max-Heap; pass `greater<int>` for Min-Heap.",
          "Call `.front()`/`.top()` BEFORE `.pop()`.",
          "Use `lower_bound` on sorted `set`/`vector` for O(log n) binary search.",
        ],
      },
      hinglish: {
        definition:
          "C++ STL `stack` (LIFO), `queue` (FIFO), `priority_queue` (O(log n) Heap) aur `set` (sorted unique elements) interview aur system tasks ke liye ready containers hain.",
        whyCreated:
          "Har algorithm mein scratch se Heap ya Balanced BST likhna time-consuming aur bug-prone tha—isliye O(1)/O(log n) fast standard containers STL mein diye gaye.",
        summary:
          "DSA interviews ke sabse zaroori STL containers: `priority_queue` (Max/Min Heap), `queue`, `stack`, aur `set` — bina scratch se likhe O(1)/O(log n) speed!",
        humanGuide: [
          "C++ STL mein 2 traps yaad rakho: (1) `priority_queue<int>` default MAX-heap hota hai (Python `heapq` ka ulta!)—min-heap ke liye `greater<int>` lagana padta hai. (2) `.pop()` kuch return nahi karta (`void`), pehle `.top()`/`.front()` padho phir `.pop()` karo!",
        ],
        productionUseCase: {
          title: "Task Schedulers & Maps Shortest Path",
          scenario: "Navigation maps (Dijkstra) aur backend job queues mein `priority_queue` se sabse urgent task O(log n) mein nikala jata hai.",
          snippet: `priority_queue<int, vector<int>, greater<int>> minHeap;\nminHeap.push(20); minHeap.push(5); // top() == 5`,
        },
        lineByLine: [
          { code: "priority_queue<int> pq; pq.top()", meaning: "Default Max-Heap sabse bada element (`50`) top par rakhta hai." },
          { code: "queue<int> q; q.front()", meaning: "FIFO queue se sabse pehle aaya item (`10`) padha." },
          { code: "set<int> s = {3, 1, 3, 2};", meaning: "Duplicates hata kar sorted `{1, 2, 3}` rakhta hai (`size == 3`)." },
        ],
        commonMistakes: [
          {
            wrong: "int val = q.pop();  // C++ mein compile error!",
            right: "int val = q.front(); q.pop();",
            why: "C++ STL mein `.pop()` void hota hai—pehle `.front()`/`.top()` lo, phir `.pop()` karo.",
          },
        ],
        miniTask:
          "`priority_queue<int, vector<int>, greater<int>>` lagakar dekho ab top par `15` kaise aata hai!",
        keyTakeaways: [
          "`priority_queue<int>` default Max-Heap hota hai.",
          "`.pop()` se pehle `.top()`/`.front()` zaroor read karo.",
          "Sorted uniqueness aur `lower_bound` ke liye `set` use karo.",
        ],
      },
    },
    codeExample: `#include <iostream>\n#include <queue>\n#include <set>\nusing namespace std;\n\nint main() {\n    priority_queue<int> pq;\n    pq.push(15); pq.push(50); pq.push(30);\n    cout << "Max Heap Top: " << pq.top() << "\\n";\n\n    queue<int> q;\n    q.push(10); q.push(20);\n    cout << "Queue Front: " << q.front() << "\\n";\n\n    set<int> s = {3, 1, 3, 2};\n    cout << "Unique Count: " << s.size() << "\\n";\n    return 0;\n}`,
    quiz: {
      prompt: "Quick Check: C++ `priority_queue<int>` order",
      code: `priority_queue<int> pq;\npq.push(10); pq.push(40); pq.push(20);\ncout << pq.top();`,
      options: [
        { id: "a", label: "10" },
        { id: "b", label: "20" },
        { id: "c", label: "40" },
        { id: "d", label: "Compile Error" },
      ],
      correctId: "c",
      explanationCorrect:
        "In C++, `priority_queue<int>` is a Max-Heap by default, so `.top()` returns `40`.",
      explanationWrong:
        "Unlike Python's `heapq`, C++ `priority_queue` puts the largest element (`40`) on top by default.",
      explanationCorrectHinglish:
        "Bilkul sahi! C++ `priority_queue` default Max-Heap hota hai, to `.top()` `40` dega!",
      explanationWrongHinglish:
        "C++ `priority_queue` mein sabse bada element (`40`) top par rehta hai!",
    },
  },
];

export const EXTRA_MYSQL_COURSES_2: LessonItem[] = [
  {
    slug: "mysql-crud-constraints-keys",
    title: "MySQL CRUD, `PRIMARY KEY`, `FOREIGN KEY` & Constraints",
    readTime: "6 min",
    difficulty: "Beginner",
    type: "Interactive",
    codeLanguage: "sql",
    expectedOutput: `id  name   email\n--  -----  ----------------\n1   Aarav  aarav@dev.in`,
    summary:
      "Design rock-solid MySQL schemas with `PRIMARY KEY`, `FOREIGN KEY`, `NOT NULL`, `UNIQUE`, and safe `WHERE`-guarded `UPDATE`/`DELETE`.",
    keyTakeaways: [
      "`PRIMARY KEY` uniquely identifies every row; `FOREIGN KEY` guarantees valid parent relationships.",
      "`NOT NULL` and `UNIQUE` enforce data integrity inside the database itself—not just in app code.",
      "ALWAYS include a `WHERE` clause on `UPDATE` and `DELETE` (or run `SELECT` first to preview!).",
    ],
    explain: {
      en: {
        definition:
          "MySQL CRUD operations create/read/update/delete rows, while `PRIMARY KEY`, `FOREIGN KEY`, `NOT NULL`, and `UNIQUE` enforce structural data rules right inside the DB.",
        whyCreated:
          "App-level checks alone fail under race conditions or multiple services hitting the same DB—database constraints permanently block duplicates and orphan child rows.",
        summary:
          "Good schemas enforce rules right in MySQL (`PRIMARY KEY`, `UNIQUE`, `FOREIGN KEY`) so bad duplicate or orphan data can never sneak into your tables.",
        humanGuide: [
          "Never rely only on frontend forms for validation! Putting `UNIQUE` on `users.email` and `FOREIGN KEY (user_id) REFERENCES users(id)` guarantees two users never register the same email and no order can exist for a non-existent user.",
          "And every developer's nightmare: running `DELETE FROM users;` or `UPDATE users SET role = 'guest';` without a `WHERE` clause! Always test your `WHERE` condition with a `SELECT` first.",
        ],
        productionUseCase: {
          title: "Multi-Tenant SaaS Data Integrity",
          scenario: "E-commerce and SaaS databases pair `UNIQUE(org_id, email)` with `ON DELETE RESTRICT` foreign keys so deleting a customer with active invoices is blocked safely.",
          snippet: `CREATE TABLE orders (\n  id INT PRIMARY KEY AUTO_INCREMENT,\n  user_id INT NOT NULL,\n  FOREIGN KEY (user_id) REFERENCES users(id)\n);`,
        },
        lineByLine: [
          { code: "id INTEGER PRIMARY KEY AUTOINCREMENT", meaning: "Auto-assigns a unique sequential row ID on every insert." },
          { code: "name TEXT NOT NULL", meaning: "Database-level guard rejecting empty/NULL names." },
          { code: "email TEXT UNIQUE NOT NULL", meaning: "Blocks duplicate account emails even under concurrent signups." },
        ],
        commonMistakes: [
          {
            wrong: "DELETE FROM users;  -- forgot WHERE clause -> deletes EVERY user!",
            right: "SELECT * FROM users WHERE id = 1;  -- verify first, then DELETE FROM users WHERE id = 1;",
            why: "Missing `WHERE` on `UPDATE`/`DELETE` wipes entire production tables instantaneously.",
          },
        ],
        miniTask:
          "Run this schema in SQL Compiler and try inserting a second row with the same `'aarav@dev.in'` email to see `UNIQUE constraint failed` live!",
        keyTakeaways: [
          "Enforce `NOT NULL`, `UNIQUE`, and `FOREIGN KEY` at the DB layer.",
          "Preview `UPDATE`/`DELETE` targets with `SELECT` first.",
          "Use soft-deletes (`deleted_at TIMESTAMP NULL`) for audit-critical records.",
        ],
      },
      hinglish: {
        definition:
          "MySQL CRUD tables mein data store/manage karta hai, aur `PRIMARY KEY`, `FOREIGN KEY`, `UNIQUE`, `NOT NULL` database ke andar hi data rules enforce karte hain.",
        whyCreated:
          "Sirf app code ke `if` checks concurrent requests mein duplicate emails ya orphan orders nahi rok sakte—isliye DB-level constraints banaye gaye.",
        summary:
          "Achhi database design mein rules MySQL ke andar (`PRIMARY KEY`, `UNIQUE`, `FOREIGN KEY`) lagaye jate hain taaki galat ya orphan data kabhi table mein na ghuse.",
        humanGuide: [
          "Sirf frontend validation par bharosa mat karo! `email VARCHAR(120) UNIQUE NOT NULL` aur `FOREIGN KEY (user_id) REFERENCES users(id)` lagane se duplicate emails aur bina user wale fake orders kabhi nahi ban sakte.",
          "Aur sabse khatarnak galti: bina `WHERE` lagaye `DELETE FROM users;` ya `UPDATE` chala dena! Update/delete se pehle hamesha same `WHERE` ke saath `SELECT` chalakar rows verify karo.",
        ],
        productionUseCase: {
          title: "SaaS & E-Commerce Schema Integrity",
          scenario: "Real companies mein `FOREIGN KEY` se guarantee milti hai ki active invoices wale customer ko galti se delete nahi kiya ja sake.",
          snippet: `CREATE TABLE orders (\n  id INT PRIMARY KEY AUTO_INCREMENT,\n  user_id INT NOT NULL,\n  FOREIGN KEY (user_id) REFERENCES users(id)\n);`,
        },
        lineByLine: [
          { code: "id INTEGER PRIMARY KEY AUTOINCREMENT", meaning: "Har naye user ko automatically unique ID milti hai." },
          { code: "name TEXT NOT NULL", meaning: "Khali/NULL naam insert karne se DB khud rokta hai." },
          { code: "email TEXT UNIQUE NOT NULL", meaning: "Do users same email se signup nahi kar sakte." },
        ],
        commonMistakes: [
          {
            wrong: "DELETE FROM users;  -- WHERE lagana bhool gaye -> poori table saaf!",
            right: "SELECT * FROM users WHERE id = 1;  -- check karke phir WHERE ke saath DELETE karo",
            why: "Bina `WHERE` ke `UPDATE`/`DELETE` poore table ki sabhi rows badal/uda deta hai!",
          },
        ],
        miniTask:
          "SQL Compiler mein is code ko khol kar same email `'aarav@dev.in'` dobara insert karke `UNIQUE constraint` error dekho!",
        keyTakeaways: [
          "`NOT NULL`, `UNIQUE`, aur `FOREIGN KEY` DB level par lagao.",
          "`UPDATE`/`DELETE` mein `WHERE` hamesha double-check karo.",
          "Important records delete karne ke bajaye `deleted_at` soft-delete rakho.",
        ],
      },
    },
    codeExample: `CREATE TABLE users (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  name TEXT NOT NULL,\n  email TEXT UNIQUE NOT NULL\n);\n\nINSERT INTO users (name, email) VALUES ('Aarav', 'aarav@dev.in');\nSELECT id, name, email FROM users WHERE id = 1;`,
    quiz: {
      prompt: "Quick Check: Preventing orphan `orders` rows without a valid user",
      code: `CREATE TABLE orders (\n  id INT PRIMARY KEY,\n  user_id INT NOT NULL,\n  -- Which constraint guarantees user_id exists in users(id)?\n);`,
      options: [
        { id: "a", label: "DEFAULT 0" },
        { id: "b", label: "FOREIGN KEY (user_id) REFERENCES users(id)" },
        { id: "c", label: "ORDER BY user_id" },
        { id: "d", label: "GROUP BY user_id" },
      ],
      correctId: "b",
      explanationCorrect:
        "A `FOREIGN KEY` enforces referential integrity so every `orders.user_id` must exist in `users.id`.",
      explanationWrong:
        "`FOREIGN KEY ... REFERENCES users(id)` prevents orphan rows pointing to non-existent users.",
      explanationCorrectHinglish:
        "Bilkul sahi! `FOREIGN KEY` ensure karta hai ki `orders.user_id` hamesha `users.id` mein maujood ho.",
      explanationWrongHinglish:
        "Orphan rows rokne ke liye `FOREIGN KEY (user_id) REFERENCES users(id)` constraint lagta hai!",
    },
  },
  {
    slug: "mysql-transactions-acid",
    title: "Transactions (`BEGIN` / `COMMIT` / `ROLLBACK`) & ACID",
    readTime: "6 min",
    difficulty: "Intermediate",
    type: "Interactive",
    codeLanguage: "sql",
    expectedOutput: `owner   balance\n------  -------\nAarav   800\nMeera   700`,
    summary:
      "Make multi-step money transfers and inventory updates all-or-nothing using SQL Transactions (`BEGIN`, `COMMIT`, `ROLLBACK`) and ACID properties.",
    keyTakeaways: [
      "A Transaction bundles multiple SQL statements so either ALL succeed (`COMMIT`) or NONE apply (`ROLLBACK`).",
      "ACID = Atomicity, Consistency, Isolation, Durability.",
      "Use `SELECT ... FOR UPDATE` inside transactions when updating shared balances/stock concurrently.",
    ],
    explain: {
      en: {
        definition:
          "A SQL Transaction (`BEGIN`/`COMMIT`/`ROLLBACK`) groups statements into one atomic ACID unit—either every step commits permanently or `ROLLBACK` undoes everything.",
        whyCreated:
          "If a server crashes between debiting Account A and crediting Account B, money vanishes—ACID transactions were created to keep multi-step financial and inventory writes consistent.",
        summary:
          "If ₹200 is deducted from Aarav and the server crashes before crediting Meera, money vanishes! Transactions make both queries succeed or fail together atomically.",
        humanGuide: [
          "Every bank transfer, seat booking, or order checkout runs inside `BEGIN; ... COMMIT;`. If step 2 fails (e.g., out of stock or DB constraint error), `ROLLBACK;` undoes step 1 cleanly!",
          "Under heavy traffic when two users try to buy the last 1 concert ticket at the same millisecond, transactions + row locks (`FOR UPDATE`) prevent double-selling.",
        ],
        productionUseCase: {
          title: "UPI Money Transfers & Ticket Inventory Locks",
          scenario: "Payment ledgers and ticket platforms wrap debit + credit + ledger-audit inserts inside one ACID transaction so balances never go out of sync.",
          snippet: `BEGIN;\nUPDATE wallets SET balance = balance - 200 WHERE id = 1 AND balance >= 200;\nUPDATE wallets SET balance = balance + 200 WHERE id = 2;\nCOMMIT;`,
        },
        lineByLine: [
          { code: "BEGIN;", meaning: "Starts an atomic transaction block (changes aren't visible/permanent yet)." },
          { code: "UPDATE wallets SET balance = balance - 200 WHERE owner = 'Aarav';", meaning: "Debits Aarav atomically inside the transaction." },
          { code: "COMMIT;", meaning: "Permanently saves both debit and credit together." },
        ],
        commonMistakes: [
          {
            wrong: "Running debit and credit as separate autocommit queries with no `BEGIN`/`COMMIT`",
            right: "Wrap multi-step updates inside `BEGIN; ... COMMIT;` and `ROLLBACK;` on failure",
            why: "If the app crashes between two autocommit queries, money leaves one account without reaching the other!",
          },
        ],
        miniTask:
          "Open this in the SQL Compiler and replace `COMMIT;` with `ROLLBACK;` to verify both balances stay `1000` and `500`!",
        keyTakeaways: [
          "Atomicity = all-or-nothing (`COMMIT` or `ROLLBACK`).",
          "Keep transactions short so row locks don't block other requests.",
          "Check `balance >= amount` atomically inside the `UPDATE` statement.",
        ],
      },
      hinglish: {
        definition:
          "SQL Transaction (`BEGIN`/`COMMIT`/`ROLLBACK`) multiple queries ko ek all-or-nothing ACID unit banata hai—sab safal hon to `COMMIT`, warna error par `ROLLBACK`.",
        whyCreated:
          "Payment cut hone ke baad aur credit hone se pehle server crash hone par paise gayab ho sakte hain—banking aur booking systems ko safe rakhne ke liye ACID transactions bane.",
        summary:
          "Agar Aarav ke account se ₹200 katne ke baad Meera mein add hone se pehle server crash ho jaye, to paise gayab ho jayenge! Transaction (`BEGIN` / `COMMIT` / `ROLLBACK`) dono steps ko all-or-nothing banata hai.",
        humanGuide: [
          "Har bank transfer, UPI payment, ya ticket booking `BEGIN; ... COMMIT;` transaction ke andar chalti hai. Agar beech mein koi bhi step fail hua to `ROLLBACK;` pehle step ko bhi wapas palat deta hai!",
          "Aur jab do users ek saath aakhri 1 ticket book kar rahe hon, to transaction + row lock (`FOR UPDATE`) double-booking hone se bachata hai.",
        ],
        productionUseCase: {
          title: "UPI Wallet Transfers & Last-Seat Booking",
          scenario: "Fintech aur e-commerce backends mein debit, credit, aur audit log teeno ek hi ACID transaction mein likhe jate hain.",
          snippet: `BEGIN;\nUPDATE wallets SET balance = balance - 200 WHERE id = 1 AND balance >= 200;\nUPDATE wallets SET balance = balance + 200 WHERE id = 2;\nCOMMIT;`,
        },
        lineByLine: [
          { code: "BEGIN;", meaning: "Atomic transaction start karta hai—dono updates ek saath commit honge." },
          { code: "UPDATE wallets SET balance = balance - 200 WHERE owner = 'Aarav';", meaning: "Pehla debit step transaction ke andar chalta hai." },
          { code: "COMMIT;", meaning: "Dono changes ko permanently save karta hai." },
        ],
        commonMistakes: [
          {
            wrong: "Bina `BEGIN`/`COMMIT` ke debit aur credit alag-alag chalana",
            right: "`BEGIN; ... COMMIT;` mein chalao aur error par `ROLLBACK;` karo",
            why: "Beech mein server crash hone par paise kat jayenge par doosre account mein credit nahi honge!",
          },
        ],
        miniTask:
          "SQL Compiler mein `COMMIT;` ko `ROLLBACK;` badal kar Run karo aur dekho balances `1000` aur `500` safe rehte hain!",
        keyTakeaways: [
          "Atomicity matlab ya to saare queries chalenge ya ek bhi nahi (`ROLLBACK`).",
          "Transactions ko chhota rakho taaki locks jaldi release hon.",
          "`WHERE balance >= 200` jaise atomic checks use karo.",
        ],
      },
    },
    codeExample: `CREATE TABLE wallets (owner TEXT PRIMARY KEY, balance INT);\nINSERT INTO wallets VALUES ('Aarav', 1000), ('Meera', 500);\n\nBEGIN;\nUPDATE wallets SET balance = balance - 200 WHERE owner = 'Aarav';\nUPDATE wallets SET balance = balance + 200 WHERE owner = 'Meera';\nCOMMIT;\n\nSELECT owner, balance FROM wallets;`,
    quiz: {
      prompt: "Quick Check: Which ACID property means 'all-or-nothing'?",
      code: `-- Debit succeeds, Credit fails -> Rollback undoes Debit`,
      options: [
        { id: "a", label: "Durability" },
        { id: "b", label: "Atomicity" },
        { id: "c", label: "Indexing" },
        { id: "d", label: "Normalization" },
      ],
      correctId: "b",
      explanationCorrect:
        "Atomicity guarantees a transaction is treated as one indivisible unit—either all operations commit or all roll back.",
      explanationWrong:
        "Atomicity is the 'all-or-nothing' guarantee in ACID transactions.",
      explanationCorrectHinglish:
        "Bilkul sahi! Atomicity ka matlab hi hai all-or-nothing (ya to sab commit ya sab rollback).",
      explanationWrongHinglish:
        "ACID mein Atomicity guarantee deti hai ki transaction poora hoga ya bilkul nahi!",
    },
  },
];
