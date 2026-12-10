import type { ModuleItem } from "@/data/types";
import {
  EXTRA_C_LESSONS,
  EXTRA_CPP_LESSONS,
  EXTRA_JAVA_LESSONS,
  EXTRA_JS_LESSONS,
  EXTRA_MYSQL_COURSES_2,
} from "@/data/multiLangExtra";

export const JAVASCRIPT_MODULES: ModuleItem[] = [
  {
    id: "js-core",
    title: "Module 1: Modern JS Core, Closures & Async",
    description:
      "Master `let`/`const`, closures, destructuring, array methods, and the async Event Loop.",
    status: "in_progress",
    lessons: [
      {
        slug: "js-variables-closures",
        title: "`let`/`const`, Hoisting & Closures in JS",
        readTime: "6 min",
        difficulty: "Beginner",
        type: "Interactive",
        codeLanguage: "javascript",
        summary:
          "Understand block scope vs function scope, why `const` prevents reassignment (not object mutation), and how closures retain state.",
        keyTakeaways: [
          "Default to `const`, use `let` only when reassigning, and avoid `var`.",
          "`const obj = { count: 1 }` still lets you update `obj.count = 2`.",
          "A closure lets an inner function access outer variables even after the outer function returns.",
        ],
        explain: {
          en: {
            definition:
              "`let` and `const` declare block-scoped bindings (`const` stops reassignment, not property mutation), while closures retain lexical outer variables after the outer function finishes.",
            whyCreated:
              "Legacy `var` leaked out of `if`/`for` blocks and corrupted shared loop counters; block scope + closures give clean private state without global pollution.",
            summary:
              "Always reach for `const` first, `let` when a variable must be reassigned, and remember that `const` locks the arrow—not the object inside it.",
            humanGuide: [
              "Old JavaScript had `var`, which leaked out of `if` blocks and `for` loops and caused endless bugs. Modern JS gives you `let` and `const`, which stay safely trapped inside their `{ ... }` block.",
              "One thing that trips up almost everyone: `const user = { name: 'Aarav' }; user.name = 'Meera';` works completely fine! `const` stops you from reassigning `user = somethingElse`, NOT from editing properties inside the object.",
              "And closures in JS work just like a backpack: when `createCounter()` returns an inner function that increments `count`, that inner function keeps `count` alive privately—even though `createCounter()` already finished!",
            ],
            lineByLine: [
              { code: "function createCounter(start = 0) { let count = start;", meaning: "Creates private `count` inside `createCounter` scope (inaccessible from outside)." },
              { code: "return () => { count += 1; return count; };", meaning: "Returned arrow function closes over `count` and keeps updating it across calls." },
              { code: "const nextHit = createCounter(10);", meaning: "Creates an isolated counter starting at `10`." },
              { code: 'const user = { name: "Aarav" }; user.name = "Meera";', meaning: "`const` keeps the binding `user` locked while allowing property edits inside the object." },
            ],
            productionUseCase: {
              title: "API Debouncing, Rate Limiters & Private Modules",
              scenario:
                "Frontend search boxes wrap keystrokes in `debounce(fn, 300)` where the `timerId` lives inside a closure—no global variable needed—while Node.js services keep private per-client token buckets inside closures.",
              snippet: `const once = (fn) => {\n  let called = false;\n  return (...args) => (called ? undefined : ((called = true), fn(...args)));\n};`,
            },
            commonMistakes: [
              {
                wrong: "for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 10);  // prints 3, 3, 3!",
                right: "for (let i = 0; i < 3; i++) setTimeout(() => console.log(i), 10);  // prints 0, 1, 2",
                why: "`var` is function-scoped so all 3 callbacks share one `i`; `let` creates a fresh block-scoped `i` per iteration.",
              },
            ],
            miniTask:
              "Create a second counter `const hitB = createCounter(100);` and verify its state stays independent of `nextHit()`.",
            keyTakeaways: [
              "`const` prevents variable reassignment, not mutating object properties.",
              "Block scope `{ }` keeps `let`/`const` clean inside loops and conditionals.",
              "Closures power React hooks, debouncers, and private module state.",
            ],
          },
          hinglish: {
            definition:
              "`let`/`const` block-scoped variables hain (`const` reassignment rokta hai, object edit nahi), aur closure outer function khatam hone par bhi uske variables ko private yaad rakhta hai.",
            whyCreated:
              "Purana `var` loops aur `if` blocks se bahar leak hokar bugs laata tha—isliye safe block scope (`let`/`const`) aur private state ke liye closures banaye gaye.",
            summary:
              "Modern JavaScript mein hamesha `const` se start karo, jahan value reassign karni ho wahan `let` lo—aur yaad rakho `const` sirf reference lock karta hai, object ke andar ke properties nahi!",
            humanGuide: [
              "Purani JS mein `var` use hota tha jo `if` aur `for` blocks se bahar leak ho jata tha. Modern JS mein `let` aur `const` apne `{ }` block ke andar hi rehte hain—bilkul safe!",
              "Ek common confusion: `const user = { name: 'Aarav' }; user.name = 'Meera';` bina error chal jata hai! Kyunki `const` sirf `user = ...` dubara assign karne se rokta hai, object ke andar ki property badalne se nahi.",
              "Aur Closure ka matlab: jab `createCounter()` apna ek inner function return karta hai jo `count` ko use karta hai, to `createCounter()` khatam hone ke baad bhi woh inner function `count` ko apne chhote backpack mein zinda rakhta hai!",
            ],
            lineByLine: [
              { code: "function createCounter(start = 0) { let count = start;", meaning: "Outer function ke andar private `count` banaya jo bahar se direct edit nahi ho sakta." },
              { code: "return () => { count += 1; return count; };", meaning: "Inner arrow function `count` ko closure mein band karke har call par badhata hai." },
              { code: "const nextHit = createCounter(10);", meaning: "10 se start hone wala apna independent counter mila." },
              { code: 'const user = { name: "Aarav" }; user.name = "Meera";', meaning: "`const` hone ke baad bhi object ke andar property update ho jati hai." },
            ],
            productionUseCase: {
              title: "Search Input Debouncing & One-Time Auth Helpers",
              scenario:
                "React/Next.js search bars mein typing par API spam rokne ke liye `debounce` closure mein `timerId` chhupata hai, aur `once(initPayment)` helpers payment init ko sirf 1 baar chalne dete hain.",
              snippet: `const once = (fn) => {\n  let called = false;\n  return (...args) => (called ? undefined : ((called = true), fn(...args)));\n};`,
            },
            commonMistakes: [
              {
                wrong: "for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 10);  // 3, 3, 3!",
                right: "for (let i = 0; i < 3; i++) setTimeout(() => console.log(i), 10);  // 0, 1, 2",
                why: "`var` loop ke liye naya scope nahi banata; `let` har iteration ko apna alag `i` deta hai.",
              },
            ],
            miniTask:
              "`const counterB = createCounter(100);` banakar Run karo aur dekho dono counters alag counts rakhte hain.",
            keyTakeaways: [
              "`var` mat use karo; default `const` aur reassignment ke liye `let`.",
              "`const` reference lock karta hai, object/array ke andar mutation nahi rokta.",
              "React hooks aur private counters closures par hi chalte hain.",
            ],
          },
        },
        codeExample: `function createCounter(start = 0) {\n  let count = start;\n  return () => {\n    count += 1;\n    return count;\n  };\n}\n\nconst nextHit = createCounter(10);\nconsole.log("Hit 1:", nextHit());\nconsole.log("Hit 2:", nextHit());\n\nconst user = { name: "Aarav" };\nuser.name = "Meera";\nconsole.log("Updated const object:", user);`,
        quiz: {
          prompt: "Quick Check: `const` with arrays in JS",
          code: `const nums = [1, 2];\nnums.push(3);\nconsole.log(nums);`,
          options: [
            { id: "a", label: "TypeError: Assignment to constant variable" },
            { id: "b", label: "[1, 2, 3]" },
            { id: "c", label: "[1, 2]" },
            { id: "d", label: "undefined" },
          ],
          correctId: "b",
          explanationCorrect:
            "`const` locks the binding `nums`, not the array contents—`nums.push(3)` mutates the array in place cleanly.",
          explanationWrong:
            "`nums = [4, 5]` would throw a TypeError, but `nums.push(3)` only mutates the existing array so it prints `[1, 2, 3]`.",
          explanationCorrectHinglish:
            "Bilkul sahi! `const` `nums` variable ko naye array par point karne se rokta hai, `.push(3)` karne se nahi!",
          explanationWrongHinglish:
            "`nums = [4]` karne par error aata, lekin `nums.push(3)` usi array ke andar add karta hai—to `[1, 2, 3]` print hoga!",
        },
      },
      {
        slug: "js-arrays-objects-destructuring",
        title: "Arrays (`map`/`filter`), Spread & Destructuring",
        readTime: "6 min",
        difficulty: "Beginner",
        type: "Interactive",
        codeLanguage: "javascript",
        summary:
          "Transform data cleanly without mutating state using `.map()`, `.filter()`, object destructuring, and `...` spread.",
        keyTakeaways: [
          "`.map()` transforms every element into a new array; `.filter()` keeps matching items.",
          "Destructuring (`const { name, role = 'user' } = data`) extracts fields with defaults.",
          "Spread `{ ...user, active: true }` creates an updated shallow copy (crucial in React!).",
        ],
        explain: {
          en: {
            definition:
              "`.map()` and `.filter()` create transformed/filtered arrays without mutating the source, destructuring unpacks fields cleanly, and `...spread` creates shallow copies.",
            whyCreated:
              "Mutating arrays/objects directly breaks UI change detection (React) and creates hard-to-trace side effects; ES6+ added immutable array transforms, spread, and destructuring.",
            summary:
              "In modern JS and React, we avoid mutating arrays/objects directly—instead we transform them cleanly with `.map()`, `.filter()`, destructuring, and `...` spread.",
            humanGuide: [
              "Think of `.map()` and `.filter()` as factory assembly lines: `.filter()` picks only the items that pass a rule, and `.map()` converts each item into a new shape without changing the original array.",
              "Destructuring saves you from writing `const name = user.name; const role = user.role;`. You just write `const { name, role = 'member' } = user;` and get clean defaults in one line.",
              "And `{ ...user, role: 'admin' }` copies all fields of `user` into a brand-new object while overriding `role`. That immutability pattern is why React can detect state updates reliably!",
            ],
            lineByLine: [
              { code: ".filter((o) => o.paid)", meaning: "Keeps only paid orders inside a new array (`orders` stays untouched)." },
              { code: ".map(({ item, price }) => ...)", meaning: "Destructures each order right in the parameter list and formats a label string." },
              { code: "`${item}: ₹${price}`", meaning: "Uses template literals for clean readable string formatting." },
            ],
            productionUseCase: {
              title: "React Immutable State Updates & API Payload Sanitizing",
              scenario:
                "React `setCart(prev => prev.filter(...))` and Next.js API formatters rely on `.map()`, `.filter()`, and `...spread` so UI re-renders trigger reliably without mutating previous state references.",
              snippet: `const updatedCart = cart.map((it) => (it.id === id ? { ...it, qty: it.qty + 1 } : it));`,
            },
            commonMistakes: [
              {
                wrong: "items.sort((a, b) => a - b) on React state array  # mutates in place!",
                right: "[...items].sort((a, b) => a - b)  # or items.toSorted(...)",
                why: "`.sort()` and `.push()` mutate the original array in place—copy with `[...items]` first so React sees a new array reference.",
              },
            ],
            miniTask:
              "Compute total paid revenue using `.reduce((sum, o) => sum + o.price, 0)` after `.filter((o) => o.paid)`!",
            keyTakeaways: [
              "Never mutate state directly in React—use `.map()`, `.filter()`, and `...spread`.",
              "Destructuring supports renaming (`name: userName`) and fallback defaults.",
              "Remember `{ ...obj }` is a shallow copy (nested objects are still shared by reference).",
            ],
          },
          hinglish: {
            definition:
              "`.map()`/`.filter()` original array ko chhede bina naya array banate hain, destructuring object/array se seedha fields nikalta hai, aur `...spread` clean copy banata hai.",
            whyCreated:
              "Original state ko direct mutate karne se React re-render nahi hota aur bugs aate hain—immutable transforms aur clean unpacking ke liye ES6+ mein yeh features aaye.",
            summary:
              "Modern JS aur React mein hum original array/object ko mutate nahi karte—`.map()`, `.filter()`, destructuring aur `...` spread se naya clean data banate hain.",
            humanGuide: [
              "`.filter()` aur `.map()` ko ek assembly line samjho: `.filter()` sirf kaam ke items chhant kar nikalta hai, aur `.map()` har item ko naye format mein badal deta hai—bina original array ko chhede!",
              "Baar-baar `user.name`, `user.age` likhne se behtar hai destructuring: `const { name, role = 'member' } = user;`. Ek hi line mein fields aur default value dono mil jati hain.",
              "Aur React mein jab state update karni hoti hai to `{ ...user, role: 'admin' }` use karte hain—yeh purane object ki shallow copy banakar sirf `role` update kar deta hai.",
            ],
            lineByLine: [
              { code: ".filter((o) => o.paid)", meaning: "Sirf paid orders naye array mein chhaante (`orders` original safe raha)." },
              { code: ".map(({ item, price }) => ...)", meaning: "Har order se seedha `item` aur `price` destructure karke label string banayi." },
              { code: "`${item}: ₹${price}`", meaning: "Backticks template literal se saaf text format kiya." },
            ],
            productionUseCase: {
              title: "React State Update & Cart Item Quantity Badhana",
              scenario:
                "React components mein direct `cart[0].qty++` karne se UI re-render nahi hota—isliye developers `.map()` aur `{ ...it, qty: it.qty + 1 }` spread use karke naya state banate hain.",
              snippet: `const updatedCart = cart.map((it) => (it.id === id ? { ...it, qty: it.qty + 1 } : it));`,
            },
            commonMistakes: [
              {
                wrong: "React state par direct `items.sort()` chalana  # original array mutate!",
                right: "[...items].sort((a, b) => a - b)  # copy banakar sort karo",
                why: "`.sort()` aur `.push()` array ko in-place badalte hain; React mein pehle `[...items]` spread banana zaroori hai.",
              },
            ],
            miniTask:
              "`.filter((o) => o.paid).reduce((acc, o) => acc + o.price, 0)` add karke total paid revenue print karo.",
            keyTakeaways: [
              "Immutable updates ke liye `.map()`, `.filter()`, aur `...spread` best hain.",
              "Destructuring se nested data nikalna aur default dena super clean hota hai.",
              "Spread `{ ...obj }` sirf 1 level tak shallow copy karta hai.",
            ],
          },
        },
        codeExample: `const orders = [\n  { id: 1, item: "Keyboard", price: 2400, paid: true },\n  { id: 2, item: "Mouse", price: 900, paid: false },\n  { id: 3, item: "Monitor", price: 14000, paid: true },\n];\n\nconst paidLabels = orders\n  .filter((o) => o.paid)\n  .map(({ item, price }) => \`\${item}: ₹\${price}\`);\n\nconsole.log("Paid:", paidLabels);`,
        quiz: {
          prompt: "Quick Check: Spread property override order",
          code: `const a = { role: "guest", active: true };\nconst b = { ...a, role: "admin" };\nconsole.log(b.role);`,
          options: [
            { id: "a", label: '"guest"' },
            { id: "b", label: '"admin"' },
            { id: "c", label: "undefined" },
            { id: "d", label: "SyntaxError" },
          ],
          correctId: "b",
          explanationCorrect:
            "Later properties overwrite earlier ones in object literals, so `role: 'admin'` wins.",
          explanationWrong:
            "In `{ ...a, role: 'admin' }`, `...a` spreads `role: 'guest'` first, then `role: 'admin'` overrides it.",
          explanationCorrectHinglish:
            "Bilkul sahi! Object spread mein jo property baad mein aati hai wahi jeet-ti hai—isliye `role` `'admin'` ho jayega.",
          explanationWrongHinglish:
            "Order dekho: pehle `...a` se `'guest'` aaya, phir `role: 'admin'` ne usse overwrite kar diya!",
        },
      },
      {
        slug: "js-promises-event-loop",
        title: "Promises, `async/await` & Microtask Queue",
        readTime: "7 min",
        difficulty: "Intermediate",
        type: "Interactive",
        codeLanguage: "javascript",
        summary:
          "Understand why `Promise.then` runs before `setTimeout(..., 0)` and how to fetch multiple APIs cleanly with `Promise.all`.",
        keyTakeaways: [
          "`async/await` is clean syntax built on top of Promises.",
          "Microtasks (Promises) always drain BEFORE Macrotasks (`setTimeout`).",
          "Use `Promise.all([...])` to run independent API calls in parallel instead of sequentially.",
        ],
        explain: {
          en: {
            definition:
              "A `Promise` represents a future async result, `async`/`await` writes asynchronous flows linearly, and the Event Loop drains Promise microtasks before `setTimeout` macrotasks.",
            whyCreated:
              "Before Promises, chaining async calls created unreadable nested 'callback hell' pyramids; Promises + `async`/`await` keep browsers non-blocking without deep callbacks.",
            summary:
              "JavaScript runs on a single thread, yet stays fast by offloading network/timers and prioritizing Promise microtasks right after the current call stack clears.",
            humanGuide: [
              "Beginners often write `const a = await fetchUser(); const b = await fetchOrders();`. If each takes 300ms, waiting one-by-one takes 600ms! When `b` doesn't depend on `a`, use `await Promise.all([fetchUser(), fetchOrders()])` so both fly out together in 300ms.",
              "Also know the Event Loop priority order (a classic frontend interview favorite): Synchronous code runs first -> then ALL Promise Microtasks (`.then` / `await` continuations) -> and only AFTER microtasks are empty does `setTimeout(..., 0)` run!",
            ],
            lineByLine: [
              { code: 'console.log("1. Sync start")', meaning: "Executes synchronously on the Call Stack right away." },
              { code: "Promise.resolve(...).then(...)", meaning: "Queues callback in the high-priority Microtask Queue (runs right after sync code finishes)." },
              { code: "const doubleAsync = async (n) => n * 2;", meaning: "An `async` function always wraps its return value inside a resolved Promise." },
              { code: 'console.log("2. Sync end")', meaning: "Still sync, so it logs BEFORE `" + "3. Promise microtask" + "`!" },
            ],
            productionUseCase: {
              title: "Next.js Dashboard Parallel Fetching (`Promise.all`)",
              scenario:
                "When loading a user dashboard (profile + notifications + billing), awaiting sequentially adds 3x latency. Production routes run `const [user, alerts, plan] = await Promise.all([...])` to cut page load time in third.",
              snippet: `const [profile, orders] = await Promise.all([fetchProfile(), fetchOrders()]);`,
            },
            commonMistakes: [
              {
                wrong: "items.forEach(async (id) => await saveItem(id));  // forEach ignores Promises!",
                right: "await Promise.all(items.map((id) => saveItem(id)));",
                why: "`Array.forEach` never waits for `async` callbacks; use `Promise.all(items.map(...))` or `for...of` with `await`.",
              },
            ],
            miniTask:
              "Add `setTimeout(() => console.log('5. Timer macrotask'), 0);` at the top and confirm it still runs LAST!",
            keyTakeaways: [
              "Run independent awaits concurrently using `Promise.all`.",
              "Always wrap `await` calls in `try { ... } catch (err) { ... }`.",
              "Execution order: Sync Call Stack → Microtasks (Promises) → Macrotasks (`setTimeout`).",
            ],
          },
          hinglish: {
            definition:
              "`Promise` future mein poora hone wala async task hai, `async/await` usse clean sync-like tarike se likhta hai, aur Event Loop microtasks ko `setTimeout` se pehle chalata hai.",
            whyCreated:
              "Purane nested callbacks ('callback hell') padhna aur debug karna mushkil tha—UI freeze kiye bina clean async APIs chalane ke liye Promises aur `async/await` bane.",
            summary:
              "JavaScript single-threaded hai, lekin `Promise` aur `async/await` se non-blocking rehta hai—aur Event Loop mein Promises (`Microtask`) hamesha `setTimeout` se pehle chalte hain!",
            humanGuide: [
              "Ek common mistake: `const a = await fetchUser(); const b = await fetchOrders();`. Agar `b` ko `a` ki zaroorat nahi hai, to line-by-line wait karne se time double lagta hai! `Promise.all([fetchUser(), fetchOrders()])` se dono calls ek saath parallel bhej sakte ho.",
              "Interviews ka favourite question—execution order kya hota hai? Sabse pehle normal Sync code chalta hai -> phir saare Promise callbacks (Microtask Queue) -> aur sabse baad mein `setTimeout(..., 0)` (Macrotask Queue) chalta hai!",
            ],
            lineByLine: [
              { code: 'console.log("1. Sync start")', meaning: "Seedha Call Stack par turant run hota hai." },
              { code: "Promise.resolve(...).then(...)", meaning: "Microtask Queue mein lagta hai—sync code khatam hote hi chalta hai." },
              { code: "const doubleAsync = async (n) => n * 2;", meaning: "`async` function return value ko Promise mein wrap kar deta hai." },
              { code: 'console.log("2. Sync end")', meaning: "Sync hone ki wajah se Promise callback se pehle print hota hai." },
            ],
            productionUseCase: {
              title: "Next.js Dashboard Calls Ko 3x Fast Karna (`Promise.all`)",
              scenario:
                "Dashboard page par agar user profile, notifications aur orders alag-alag fetch karne hon, to ek ke baad ek `await` ke bajaye `Promise.all([...])` lagakar teeno APIs saath chalate hain.",
              snippet: `const [profile, orders] = await Promise.all([fetchProfile(), fetchOrders()]);`,
            },
            commonMistakes: [
              {
                wrong: "ids.forEach(async (id) => await save(id));  // wait hi nahi karega!",
                right: "await Promise.all(ids.map((id) => save(id)));",
                why: "`forEach` `async` promises ka wait nahi karta—parallel ke liye `Promise.all(ids.map(...))` ya serial ke liye `for...of` lagao.",
              },
            ],
            miniTask:
              "Line 2 par `setTimeout(() => console.log('0. Macrotask'), 0);` add karke Run karo aur dekho phir bhi sabse aakhir mein print hota hai.",
            keyTakeaways: [
              "Independent API calls ko `Promise.all` se parallel chalao.",
              "`await` errors pakadne ke liye `try / catch` zaroor lagao.",
              "Order yaad rakho: Sync → Promises (Microtasks) → `setTimeout` (Macrotasks).",
            ],
          },
        },
        codeExample: `console.log("1. Sync start");\n\nPromise.resolve("3. Promise microtask").then((msg) => console.log(msg));\n\nconst doubleAsync = async (n) => n * 2;\ndoubleAsync(21).then((res) => console.log("4. Async result:", res));\n\nconsole.log("2. Sync end");`,
        quiz: {
          prompt: "Quick Check: Event Loop print order",
          code: `console.log("A");\nsetTimeout(() => console.log("B"), 0);\nPromise.resolve().then(() => console.log("C"));\nconsole.log("D");`,
          options: [
            { id: "a", label: "A, B, C, D" },
            { id: "b", label: "A, D, B, C" },
            { id: "c", label: "A, D, C, B" },
            { id: "d", label: "A, C, D, B" },
          ],
          correctId: "c",
          explanationCorrect:
            "Sync logs `A` and `D` run first, then the Promise microtask `C` drains before `setTimeout` macrotask `B`!",
          explanationWrong:
            "Sync code (`A`, `D`) runs first, then Microtasks (`C`) always run before Macrotasks (`B`).",
          explanationCorrectHinglish:
            "Ekdam sahi! Pehle Sync (`A`, `D`), phir Promise Microtask (`C`), aur aakhir mein `setTimeout` (`B`) chalega!",
          explanationWrongHinglish:
            "Event Loop rule: pehle sync (`A`, `D`), phir Promise (`C`), aur sabse baad `setTimeout` (`B`) → `A, D, C, B`!",
        },
      },
      ...EXTRA_JS_LESSONS,
    ],
  },
];

export const JAVA_MODULES: ModuleItem[] = [
  {
    id: "java-core-collections",
    title: "Module 1: JVM, OOP, Collections & Streams",
    description:
      "Master Java types, classes, `ArrayList`/`HashMap`, and modern Java Streams + Exceptions.",
    status: "in_progress",
    lessons: [
      {
        slug: "java-jvm-types-oop",
        title: "JVM, Primitives vs Objects & Java OOP",
        readTime: "6 min",
        difficulty: "Beginner",
        type: "Interactive",
        codeLanguage: "java",
        expectedOutput: `User: Aarav (Pro)\nSame text (.equals): true`,
        summary:
          "Understand why Java strings must be compared with `.equals()`, how primitives differ from reference objects, and clean class encapsulation.",
        keyTakeaways: [
          "Primitives (`int`, `double`, `boolean`) hold values directly; objects hold heap references.",
          "Always compare Java `String` values using `.equals()`, NEVER `==`.",
          "Use `private` fields with constructors/getters (or `record` in Java 16+) for clean encapsulation.",
        ],
        explain: {
          en: {
            definition:
              "In Java, primitives (`int`, `boolean`) hold direct stack values, while Objects (`String`, classes) hold heap references compared by content via `.equals()`.",
            whyCreated:
              "Separating lightweight stack primitives from full heap objects optimizes speed and RAM while letting custom classes encapsulate state safely on the JVM.",
            summary:
              "In Java, primitives store raw values directly on the stack, while objects (including `String`) live on the heap—which is why `.equals()` is mandatory for comparing strings.",
            humanGuide: [
              "If you come from Python or JS, `if (s1 == s2)` looks completely natural—but in Java, `==` compares memory addresses for objects, NOT text! Two separate `new String(\"hi\")` objects hold identical text yet `s1 == s2` is `false`. Always write `s1.equals(s2)`!",
              "Also notice Java splits data into fast primitives (`int`, `long`, `boolean`) and full objects (`Integer`, `String`, `User`). Primitives cannot be `null`, while wrapper/object references can.",
              "For clean modern Java models, keep fields `private final` or use a `record User(String name, String plan) {}` to skip getter/constructor boilerplate!",
            ],
            lineByLine: [
              { code: "private final String name;", meaning: "Encapsulates immutable per-user state so outside code cannot overwrite it." },
              { code: "this.name = name;", meaning: "Uses `this` to bind constructor argument into this object's field." },
              { code: 'String a = new String("java");', meaning: "Explicitly allocates two distinct String objects on the JVM heap." },
              { code: "a.equals(b)", meaning: "Compares string contents character-by-character (`true`), unlike `==` (`false`)." },
            ],
            productionUseCase: {
              title: "Spring Boot DTOs & Immutable Java `record` Models",
              scenario:
                "Spring Boot REST APIs model request/response payloads using `record LoginReq(String email, String role) {}` so fields stay thread-safe and `.equals()`, `hashCode()`, and `toString()` work cleanly in logs and caches.",
              snippet: `public record UserDTO(long id, String email, String plan) {}`,
            },
            commonMistakes: [
              {
                wrong: "if (req.role == \"ADMIN\")  // fails if req.role came from JSON/DB heap!",
                right: "if (\"ADMIN\".equals(req.role))  // null-safe content check!",
                why: "`==` checks object reference equality, and putting the literal `\"ADMIN\"` on the left avoids `NullPointerException` if `req.role` is null.",
              },
            ],
            miniTask:
              "Try printing `(a == b)` right before `a.equals(b)` and observe why `==` prints `false`.",
            keyTakeaways: [
              "Compare Strings and objects with `.equals()`, not `==`.",
              "Primitives (`int`, `boolean`) store values directly; Objects store heap pointers.",
              "Modern Java `record` gives immutable value classes in one line.",
            ],
          },
          hinglish: {
            definition:
              "Java mein primitives (`int`, `boolean`) stack mein seedha value rakhte hain, jabki Objects (`String`, classes) heap par bante hain aur `.equals()` se compare hote hain.",
            whyCreated:
              "Fast speed + low memory ke liye primitives bane, aur safe OOP encapsulation + 'Write Once, Run Anywhere' JVM portability ke liye objects banaye gaye.",
            summary:
              "Java mein primitives (`int`, `boolean`) stack mein seedha value rakhte hain, jabki objects (jaise `String`) heap mein rehte hain—isliye String compare karne ke liye hamesha `.equals()` lagana padta hai!",
            humanGuide: [
              "Python/JS se aane par `if (s1 == s2)` likhne ki aadat hoti hai—lekin Java mein objects par `==` text nahi, balki memory address check karta hai! Do alag `new String(\"hi\")` objects ka text same hone par bhi `==` `false` dega. Isliye hamesha `s1.equals(s2)` use karo.",
              "Java mein data 2 tarah ka hota hai: fast primitives (`int`, `double`, `boolean`) jo `null` nahi ho sakte, aur Objects (`Integer`, `String`, `User`) jo heap mein bante hain.",
              "Clean code ke liye fields ko `private` rakho, ya modern Java mein `record User(String name, String plan) {}` use karo!",
            ],
            lineByLine: [
              { code: "private final String name;", meaning: "Field ko private aur immutable banaya taaki bahar se change na ho." },
              { code: "this.name = name;", meaning: "`this` se current object ke field mein constructor argument save kiya." },
              { code: 'String a = new String("java");', meaning: "JVM heap mein 2 alag `String` objects banaye." },
              { code: "a.equals(b)", meaning: "Donon strings ka asli text match karke `true` return kiya." },
            ],
            productionUseCase: {
              title: "Spring Boot Entities & Java `record` API DTOs",
              scenario:
                "Enterprise Spring Boot backends mein API requests aur responses immutable `record` classes se bante hain aur config/auth string checks hamesha `\"ADMIN\".equals(role)` se hote hain taaki `NullPointerException` na aaye.",
              snippet: `public record UserDTO(long id, String email, String plan) {}`,
            },
            commonMistakes: [
              {
                wrong: "if (role == \"ADMIN\")  // heap strings par false + null crash risk!",
                right: "if (\"ADMIN\".equals(role))  // null-safe + exact text match",
                why: "`==` address check karta hai, aur `\"ADMIN\"` ko left rakhne se `role` null hone par bhi NPE nahi aata!",
              },
            ],
            miniTask:
              "`a.equals(b)` ke upar `(a == b)` bhi print karke Run karo aur farq dekho.",
            keyTakeaways: [
              "`String` aur objects compare karne ke liye hamesha `.equals()` use karo.",
              "Primitives mein value hoti hai; Objects mein memory reference hota hai.",
              "Java `record` se clean immutable models 1 line mein ban jate hain.",
            ],
          },
        },
        codeExample: `public class Main {\n    static class User {\n        private final String name;\n        private final String plan;\n\n        User(String name, String plan) {\n            this.name = name;\n            this.plan = plan;\n        }\n\n        public String label() {\n            return name + " (" + plan + ")";\n        }\n    }\n\n    public static void main(String[] args) {\n        User u = new User("Aarav", "Pro");\n        String a = new String("java");\n        String b = new String("java");\n        System.out.println("User: " + u.label());\n        System.out.println("Same text (.equals): " + a.equals(b));\n    }\n}`,
        quiz: {
          prompt: "Quick Check: Comparing two `new String(...)` in Java",
          code: `String a = new String("hi");\nString b = new String("hi");\nSystem.out.println((a == b) + " " + a.equals(b));`,
          options: [
            { id: "a", label: "true true" },
            { id: "b", label: "false true" },
            { id: "c", label: "true false" },
            { id: "d", label: "false false" },
          ],
          correctId: "b",
          explanationCorrect:
            "`new String(...)` allocates two distinct heap objects so `a == b` is `false`, while `.equals()` compares characters and returns `true`.",
          explanationWrong:
            "`==` checks object reference equality (`false`), whereas `.equals()` checks string content (`true`).",
          explanationCorrectHinglish:
            "Bilkul sahi! `new String` se 2 alag objects bane isliye `==` `false` dega, lekin `.equals()` text check karke `true` dega!",
          explanationWrongHinglish:
            "Yaad rakho Java mein `==` memory address check karta hai (`false`) aur `.equals()` content check karta hai (`true`)!",
        },
      },
      {
        slug: "java-collections-hashmap",
        title: "`ArrayList`, `HashMap` & Generics",
        readTime: "6 min",
        difficulty: "Intermediate",
        type: "Interactive",
        codeLanguage: "java",
        expectedOutput: `Scores: {Aarav=95, Meera=98}\nKabir score: 0`,
        summary:
          "Use Java's type-safe Generics (`List<String>`, `Map<String, Integer>`) and `getOrDefault` for clean O(1) lookups.",
        keyTakeaways: [
          "Program to interfaces (`List<String> list = new ArrayList<>()`), not concrete classes.",
          "Generics require wrapper classes (`Integer`, `Double`), not primitives (`int`).",
          "`map.getOrDefault(key, 0)` avoids `NullPointerException` cleanly.",
        ],
        explain: {
          en: {
            definition:
              "`ArrayList<T>` is Java's resizable array and `HashMap<K, V>` is its O(1) hash map, parameterized by compile-time Generic types.",
            whyCreated:
              "Fixed Java arrays (`int[5]`) cannot resize dynamically, and raw pre-Java-5 collections caused runtime `ClassCastException` crashes—Generics + Collections enforce type safety at compile time.",
            summary:
              "Java's `ArrayList` and `HashMap` give you dynamic arrays and O(1) hash tables with compile-time type safety via Generics (`<String, Integer>`).",
            humanGuide: [
              "Always declare variables using the interface on the left: `List<String> names = new ArrayList<>();` and `Map<String, Integer> scores = new HashMap<>();`. Why? Because later you can swap `HashMap` for `LinkedHashMap` or `ConcurrentHashMap` in one spot without breaking callers!",
              "Notice you write `List<Integer>`, not `List<int>`—Java Generics only work with object types, and Java automatically boxes `95` into an `Integer` for you.",
              "And in production Java, `scores.getOrDefault(\"Kabir\", 0)` saves you from dreaded `NullPointerException` crashes when a key isn't present.",
            ],
            lineByLine: [
              { code: "Map<String, Integer> scores = new HashMap<>();", meaning: "Programs to the `Map` interface while instantiating an O(1) `HashMap`." },
              { code: 'scores.put("Aarav", 95);', meaning: "Autoboxes primitive `95` into `Integer` and stores it under key `'Aarav'`." },
              { code: 'scores.getOrDefault("Kabir", 0)', meaning: "Returns `0` safely instead of `null` when `'Kabir'` is missing." },
            ],
            productionUseCase: {
              title: "Thread-Safe In-Memory Caches & Grouping Requests",
              scenario:
                "Spring services maintain per-user request counters or config caches with `Map<String, List<Order>> grouped = new HashMap<>()` and `grouped.computeIfAbsent(userId, k -> new ArrayList<>()).add(order)`—no `if (map.containsKey)` boilerplate needed.",
              snippet: `Map<String, List<String>> groups = new HashMap<>();\ngroups.computeIfAbsent("dev", k -> new ArrayList<>()).add("Aarav");`,
            },
            commonMistakes: [
              {
                wrong: "int val = scores.get(\"Missing\");  // NullPointerException unboxing null!",
                right: "int val = scores.getOrDefault(\"Missing\", 0);",
                why: "Calling `.get()` returns `null`, and unboxing `null` into primitive `int` throws an immediate `NullPointerException`.",
              },
            ],
            miniTask:
              "Add `scores.putIfAbsent(\"Aarav\", 50);` and verify `'Aarav'` stays `95` instead of being overwritten!",
            keyTakeaways: [
              "Declare `List<T>` / `Map<K, V>` on the left for flexibility.",
              "Use wrapper types (`Integer`, `Long`) inside Generics.",
              "`getOrDefault` and `computeIfAbsent` keep Map code clean and null-safe.",
            ],
          },
          hinglish: {
            definition:
              "`ArrayList<T>` dynamic resizable list hai aur `HashMap<K, V>` O(1) hash table hai—Generics (`<...>`) ke saath jo compile time par hi galat type rok dete hain.",
            whyCreated:
              "Fixed arrays grow nahi kar sakte the aur bina Generics ke galat type daalne par runtime crash aata tha—safe, resizable collections ke liye Generics + Collections Framework bana.",
            summary:
              "Java ke `ArrayList` aur `HashMap` aapko dynamic arrays aur O(1) hash tables dete hain—Generics (`<String, Integer>`) ke saath compile-time safety milti hai.",
            humanGuide: [
              "Best practice: left side par interface likho (`List<String> names = new ArrayList<>();` aur `Map<String, Integer> scores = new HashMap<>();`). Kal ko `HashMap` badal kar `ConcurrentHashMap` karna ho to baaki code nahi tootega!",
              "Dhyan rakho Generics mein `int` nahi chalta, `Integer` wrapper likhna padta hai (`List<Integer>`).",
              "Aur `scores.get(\"Kabir\")` missing key par `null` deta hai jisse `NullPointerException` aa sakta hai—isliye `scores.getOrDefault(\"Kabir\", 0)` use karna safe rehta hai.",
            ],
            lineByLine: [
              { code: "Map<String, Integer> scores = new HashMap<>();", meaning: "`Map` interface reference par fast O(1) `HashMap` banaya." },
              { code: 'scores.put("Aarav", 95);', meaning: "Java `95` ko khud `Integer` object mein box karke save karta hai." },
              { code: 'scores.getOrDefault("Kabir", 0)', meaning: "Key na hone par `null` ki jagah safely `0` return hota hai." },
            ],
            productionUseCase: {
              title: "Grouping Logs & Safe Config Caches",
              scenario:
                "Java microservices mein orders ya roles group karne ke liye `computeIfAbsent` aur counters ke liye `getOrDefault` roz use hota hai taaki `NullPointerException` kabhi production na crash kare.",
              snippet: `Map<String, List<String>> groups = new HashMap<>();\ngroups.computeIfAbsent("dev", k -> new ArrayList<>()).add("Aarav");`,
            },
            commonMistakes: [
              {
                wrong: "int val = scores.get(\"Missing\");  // null unbox par NullPointerException!",
                right: "int val = scores.getOrDefault(\"Missing\", 0);",
                why: "Missing key par `.get()` `null` deta hai, jise `int` mein assign karte hi NPE crash hota hai.",
              },
            ],
            miniTask:
              "`scores.putIfAbsent(\"Aarav\", 50);` add karke Run karo aur dekho Aarav ka `95` safe rehta hai.",
            keyTakeaways: [
              "Left side par interface (`List`, `Map`) aur right side par implementation rakho.",
              "Generics ke andar wrapper classes (`Integer`, `Double`) aati hain.",
              "`NullPointerException` se bachne ke liye `getOrDefault` use karo.",
            ],
          },
        },
        codeExample: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> scores = new HashMap<>();\n        scores.put("Aarav", 95);\n        scores.put("Meera", 98);\n\n        System.out.println("Scores: " + scores);\n        System.out.println("Kabir score: " + scores.getOrDefault("Kabir", 0));\n    }\n}`,
        quiz: {
          prompt: "Quick Check: Valid generic List declaration in Java",
          code: `// Which declaration compiles cleanly?`,
          options: [
            { id: "a", label: "List<int> nums = new ArrayList<>();" },
            { id: "b", label: "List<Integer> nums = new ArrayList<>();" },
            { id: "c", label: "ArrayList<int> nums = new List<>();" },
            { id: "d", label: "List<Integer> nums = new List<>();" },
          ],
          correctId: "b",
          explanationCorrect:
            "`List` is an interface (cannot be instantiated with `new List<>()`), and Generics require wrapper class `Integer` instead of primitive `int`.",
          explanationWrong:
            "Remember two rules: Generics need `Integer` (not `int`), and you instantiate concrete `ArrayList<>()`, not interface `List<>()`.",
          explanationCorrectHinglish:
            "Bilkul sahi! Generics mein `Integer` chahiye (`int` nahi), aur `new ArrayList<>()` instantiate hota hai (`new List<>()` nahi)!",
          explanationWrongHinglish:
            "2 rules check karo: `int` ki jagah `Integer` lagta hai aur `List` interface hai isliye `new ArrayList<>()` banega!",
        },
      },
      {
        slug: "java-streams-exceptions",
        title: "Java Streams API & Exception Handling",
        readTime: "6 min",
        difficulty: "Intermediate",
        type: "Interactive",
        codeLanguage: "java",
        expectedOutput: `Top scores: [95, 98]\nHandled safely: Invalid score`,
        summary:
          "Filter and transform collections declaratively with `.stream()` and handle checked vs unchecked exceptions cleanly.",
        keyTakeaways: [
          "Streams (`filter`, `map`, `toList`) process pipelines lazily without mutating the source list.",
          "Checked exceptions (`IOException`) must be caught or declared; unchecked (`IllegalArgumentException`) signal caller bugs.",
          "Use `try-with-resources` (`try (var br = ...)`) just like Python's `with` for auto-closing!",
        ],
        explain: {
          en: {
            definition:
              "Java Streams provide declarative lazy `filter`/`map`/`toList` data pipelines, while structured Exceptions + `try-with-resources` guarantee error propagation and auto-cleanup.",
            whyCreated:
              "Verbose `for` loops mutated shared lists and manual `finally { close(); }` blocks leaked handles; Java 7/8 added Streams and `try-with-resources` for clean, leak-free backends.",
            summary:
              "Java Streams let you write clean `filter -> map -> collect` data pipelines, while `try-with-resources` guarantees files and DB connections never leak.",
            humanGuide: [
              "Instead of creating temporary `ArrayList` loops everywhere, Java 8+ Streams let you write `scores.stream().filter(s -> s >= 90).toList()`. Nothing runs until the terminal operation (`.toList()`, `.count()`, `.forEach()`) is called!",
              "For errors, Java splits exceptions into Checked (compile-time enforced, e.g., `IOException` when a file is missing) and Unchecked (`RuntimeException`, e.g., `IllegalArgumentException` for bad input).",
              "Just like Python's `with` statement, Java has `try (Scanner sc = new Scanner(...)) { ... }` which automatically closes resources when the block finishes.",
            ],
            lineByLine: [
              { code: "if (s < 0 || s > 100) throw new IllegalArgumentException(...);", meaning: "Fail-fast guard rejecting invalid arguments with an unchecked runtime exception." },
              { code: "scores.stream().filter(s -> s >= 90).toList()", meaning: "Lazily filters scores `>= 90` into a new immutable list without mutating `scores`." },
              { code: "try { validateScore(150); } catch (IllegalArgumentException e)", meaning: "Catches specific validation error cleanly instead of crashing `main`." },
            ],
            productionUseCase: {
              title: "API DTO Mapping & Safe File/DB Cleanup (`try-with-resources`)",
              scenario:
                "Spring controllers transform database entities (`users.stream().map(UserDTO::from).toList()`) cleanly while DAO helpers wrap `Connection`/`PreparedStatement` inside `try (var conn = ds.getConnection())` so DB pools never leak under errors.",
              snippet: `try (var reader = Files.newBufferedReader(path)) {\n    return reader.lines().filter(l -> l.contains("ERROR")).count();\n}`,
            },
            commonMistakes: [
              {
                wrong: "catch (Exception e) { }  // swallowing exceptions silently!",
                right: "Catch specific exceptions (`IllegalArgumentException`, `IOException`) and log or rethrow",
                why: "Empty `catch` blocks hide root causes in production logs and make debugging outages a nightmare.",
              },
            ],
            miniTask:
              "Add `.map(s -> s + 2)` between `.filter(...)` and `.toList()` to give 2 bonus points to top scorers!",
            keyTakeaways: [
              "Stream pipelines don't mutate the original collection.",
              "Always prefer `try-with-resources` over manual `.close()` in `finally`.",
              "Throw `IllegalArgumentException` early when validating method inputs.",
            ],
          },
          hinglish: {
            definition:
              "Java Streams collections par declarative `filter -> map -> toList` pipelines chalate hain, aur `try-with-resources` error hone par bhi files/DB connections auto-close karta hai.",
            whyCreated:
              "Bade nested loops aur manual `.close()` mein leakage bugs bahut hote the—clean immutable transforms aur guaranteed resource cleanup ke liye Streams aur `try-with-resources` aaye.",
            summary:
              "Java Streams se `filter -> map -> toList` pipelines cleanly banti hain, aur `try-with-resources` Python ke `with` ki tarah resources ko auto-close karta hai.",
            humanGuide: [
              "Har baar temporary loop likh kar nayi `ArrayList` bharne ke bajaye Java Streams use karo: `scores.stream().filter(s -> s >= 90).toList()`. Original list bilkul safe rehti hai!",
              "Exceptions mein 2 types hain: Checked (`IOException`, jise compiler handle karne ko bolta hai) aur Unchecked (`IllegalArgumentException`, jo runtime par bad input par throw hota hai).",
              "File ya database connection leak na ho iske liye `try (var res = ...) { ... }` (`try-with-resources`) lagao—block khatam hote hi apne aap close ho jata hai.",
            ],
            lineByLine: [
              { code: "if (s < 0 || s > 100) throw new IllegalArgumentException(...);", meaning: "Galat score aate hi fail-fast validation exception throw hoti hai." },
              { code: "scores.stream().filter(s -> s >= 90).toList()", meaning: "Bina `scores` ko badle `>= 90` wale scores ki nayi list banayi." },
              { code: "try { validateScore(150); } catch (IllegalArgumentException e)", meaning: "Program crash karne ke bajaye specific exception safely pakdi." },
            ],
            productionUseCase: {
              title: "DTO Mapping & DB Pool Leaks Se Bachav (`try-with-resources`)",
              scenario:
                "Spring services `users.stream().map(UserDTO::from).toList()` se clean API responses banati hain, aur JDBC queries `try (var conn = ...)` mein chalti hain taaki error par bhi connection wapas pool mein chala jaye.",
              snippet: `try (var reader = Files.newBufferedReader(path)) {\n    return reader.lines().filter(l -> l.contains("ERROR")).count();\n}`,
            },
            commonMistakes: [
              {
                wrong: "catch (Exception e) { }  // error chup-chaap nigal lena!",
                right: "Specific exception pakdo aur log ya clear error response bhejo",
                why: "Khali `catch` block production bugs ko bilkul chhupa deta hai—crash reason kabhi pata nahi chalta.",
              },
            ],
            miniTask:
              "`.filter(...)` ke baad `.map(s -> Math.min(100, s + 2))` add karke Run karo aur 2 bonus marks dekho.",
            keyTakeaways: [
              "Streams original list mutate nahi karte aur terminal op (`.toList()`) par execute hote hain.",
              "Resource cleanup ke liye `try-with-resources` best hai.",
              "Bad arguments par `IllegalArgumentException` throw karke fail-fast karo.",
            ],
          },
        },
        codeExample: `import java.util.*;\n\npublic class Main {\n    static void validateScore(int s) {\n        if (s < 0 || s > 100) throw new IllegalArgumentException("Invalid score");\n    }\n\n    public static void main(String[] args) {\n        List<Integer> scores = List.of(72, 95, 84, 98);\n        List<Integer> top = scores.stream().filter(s -> s >= 90).toList();\n        System.out.println("Top scores: " + top);\n\n        try {\n            validateScore(150);\n        } catch (IllegalArgumentException e) {\n            System.out.println("Handled safely: " + e.getMessage());\n        }\n    }\n}`,
        quiz: {
          prompt: "Quick Check: Java Streams immutability",
          code: `List<Integer> nums = List.of(1, 2, 3, 4);\nList<Integer> evens = nums.stream().filter(n -> n % 2 == 0).toList();\nSystem.out.println(nums.size() + " " + evens.size());`,
          options: [
            { id: "a", label: "2 2" },
            { id: "b", label: "4 2" },
            { id: "c", label: "4 4" },
            { id: "d", label: "UnsupportedOperationException" },
          ],
          correctId: "b",
          explanationCorrect:
            "Streams never modify the source list `nums` (size stays 4); `evens` is a new list of size 2.",
          explanationWrong:
            "`nums` remains untouched (size 4) while `.filter(...).toList()` produces a new 2-element list.",
          explanationCorrectHinglish:
            "Bilkul sahi! Stream original `nums` (size 4) ko nahi chhedta, aur `evens` mein 2 items aate hain → `4 2`!",
          explanationWrongHinglish:
            "Stream original list ko mutate nahi karta—`nums.size()` 4 hi rahega aur `evens.size()` 2 hoga!",
        },
      },
      ...EXTRA_JAVA_LESSONS,
    ],
  },
];

export const C_MODULES: ModuleItem[] = [
  {
    id: "c-memory-pointers",
    title: "Module 1: C Pointers, Stack & Dynamic Memory",
    description:
      "Understand `&` address-of, `*` dereference, pointer arithmetic, structs, and `malloc`/`free`.",
    status: "in_progress",
    lessons: [
      {
        slug: "c-pointers-memory-addresses",
        title: "Pointers (`&`, `*`) & Stack Memory",
        readTime: "6 min",
        difficulty: "Intermediate",
        type: "Interactive",
        codeLanguage: "c",
        expectedOutput: `Before swap: a=10, b=20\nAfter swap: a=20, b=10`,
        summary:
          "Stop fearing pointers—a pointer is literally just a variable that stores another variable's house address (`&x`) so `*p` can visit and edit it.",
        keyTakeaways: [
          "`&x` gives the memory address of `x` ('address-of').",
          "`int *p = &x;` declares a pointer storing that address; `*p` reads/writes the value at that address.",
          "Passing pointers (`swap(&a, &b)`) lets a C function modify caller variables directly.",
        ],
        explain: {
          en: {
            definition:
              "A pointer (`int *p`) is a variable storing the memory address (`&x`) of another variable, letting `*p` directly read or mutate the value at that address.",
            whyCreated:
              "C passes function arguments by value (copies); pointers were created so functions can modify caller data in place, traverse memory buffers, and avoid copying huge structs.",
            summary:
              "A pointer isn't dark magic—it's just a variable holding a memory address (`&x`), and `*p` means 'go to that address and touch the value inside'.",
            humanGuide: [
              "In C, calling `swap(a, b)` normally passes COPIES of `a` and `b`—so swapping them inside `swap` leaves the caller's variables completely unchanged!",
              "To fix that, you pass their memory addresses (`&a`, `&b`)! Think of `&a` as writing down your friend's home address on a sticky note (`int *pa = &a`).",
              "Inside `swap`, writing `*pa = 20` means 'follow the address stored in `pa` and change the value inside that house'. Always initialize pointers (`NULL` if empty) and never dereference a `NULL` pointer!",
            ],
            lineByLine: [
              { code: "void swap(int *pa, int *pb)", meaning: "Accepts memory addresses (`int*`) instead of plain integer copies." },
              { code: "int tmp = *pa;", meaning: "Reads (`*` dereference) the value stored at address `pa`." },
              { code: "*pa = *pb; *pb = tmp;", meaning: "Mutates the original variables in `main` directly via their addresses." },
              { code: "swap(&a, &b);", meaning: "Uses `&` (address-of) to hand `a` and `b`'s locations to `swap`." },
            ],
            productionUseCase: {
              title: "Embedded Firmware Registers & Zero-Copy Packet Buffers",
              scenario:
                "Linux kernels, embedded STM32 firmware, and high-frequency network drivers write directly to hardware registers and share huge buffers across C functions using pointers—avoiding stack overflows and costly copies.",
              snippet: `void parse_header(const uint8_t *buf, size_t len, uint16_t *out_port) {\n    if (buf && out_port && len >= 2) *out_port = (buf[0] << 8) | buf[1];\n}`,
            },
            commonMistakes: [
              {
                wrong: "int *p; *p = 10;  // uninitialized wild pointer -> Segfault!",
                right: "int x = 0; int *p = &x;  // or initialize `int *p = NULL;` and check first",
                why: "Dereferencing an uninitialized or `NULL` pointer writes to random/protected RAM, causing an instant segmentation fault.",
              },
            ],
            miniTask:
              "Print the pointer address using `printf(\"%p\\n\", (void*)&a);` inside `main()` to inspect the real stack address.",
            keyTakeaways: [
              "`&` = get address; `*` = follow address (dereference).",
              "Pass pointers to functions when you need to mutate caller variables or avoid copying large structs.",
              "Always check `if (p != NULL)` before dereferencing `*p`.",
            ],
          },
          hinglish: {
            definition:
              "Pointer (`int *p`) ek variable hai jo kisi doosre variable ka memory address (`&x`) rakhta hai, jisse `*p` us jagah ki value direct read/edit kar sakta hai.",
            whyCreated:
              "C mein functions by default copy lete hain—caller ki asli values edit karne, arrays/hardware registers access karne aur bade structs ki copy bachane ke liye pointers bane.",
            summary:
              "Pointer se darne ki zaroorat nahi—pointer bas ek aisa variable hai jo kisi doosre variable ka ghar ka pata (`&x`) store karta hai, aur `*p` matlab 'us pate par jaakar value badal do'.",
            humanGuide: [
              "C mein agar aap seedha `swap(a, b)` call karo, to function ke paas `a` aur `b` ki sirf photocopy jati hai—to function ke andar swap karne par `main()` ke `a` aur `b` bilkul nahi badalte!",
              "Isliye hum `&a` aur `&b` (unke memory addresses) bhejte hain! Socho `&a` ek kagaz par likha ghar ka address hai jisse `int *pa` pointer pakadta hai.",
              "Function ke andar `*pa = 20` likhne ka matlab hai: '`pa` mein jo address likha hai us ghar ke andar jaakar value `20` kar do'. Bas dhyan rakho ki `NULL` pointer par kabhi `*p` mat chalana warna segmentation fault aa jayega!",
            ],
            lineByLine: [
              { code: "void swap(int *pa, int *pb)", meaning: "Values ki copy nahi, balki memory addresses (`int*`) accept karta hai." },
              { code: "int tmp = *pa;", meaning: "`*pa` se `pa` address par rakhi asli value padhi." },
              { code: "*pa = *pb; *pb = tmp;", meaning: "`main()` ke original `a` aur `b` ki values memory mein swap ki." },
              { code: "swap(&a, &b);", meaning: "`&` operator se dono variables ka address function ko diya." },
            ],
            productionUseCase: {
              title: "Embedded Hardware Drivers & Zero-Copy Network Buffers",
              scenario:
                "Linux kernel, embedded robotics, aur network drivers mein hardware registers read karne ya bade packet buffers ko bina copy kiye pass karne ke liye pointers (`uint8_t *buf`) use hote hain.",
              snippet: `void parse_header(const uint8_t *buf, size_t len, uint16_t *out_port) {\n    if (buf && out_port && len >= 2) *out_port = (buf[0] << 8) | buf[1];\n}`,
            },
            commonMistakes: [
              {
                wrong: "int *p; *p = 10;  // wild pointer se Segmentation Fault!",
                right: "int x = 0; int *p = &x;  // ya `NULL` set karke check lagao",
                why: "Bina valid address set kiye `*p` likhne par program invalid memory touch karke crash ho jata hai.",
              },
            ],
            miniTask:
              "`printf(\"Address of a: %p\\n\", (void*)&a);` add karke Run karo aur original stack address dekho.",
            keyTakeaways: [
              "`&x` se address milta hai; `*p` us address ki value padhta/badalta hai.",
              "Caller variables modify karne ke liye pointers pass karte hain.",
              "Uninitialized ya `NULL` pointer ko kabhi dereference mat karo.",
            ],
          },
        },
        codeExample: `#include <stdio.h>\n\nvoid swap(int *pa, int *pb) {\n    int tmp = *pa;\n    *pa = *pb;\n    *pb = tmp;\n}\n\nint main() {\n    int a = 10, b = 20;\n    printf("Before swap: a=%d, b=%d\\n", a, b);\n    swap(&a, &b);\n    printf("After swap: a=%d, b=%d\\n", a, b);\n    return 0;\n}`,
        quiz: {
          prompt: "Quick Check: Dereferencing pointer `p`",
          code: `int x = 5;\nint *p = &x;\n*p = *p + 10;\nprintf("%d", x);`,
          options: [
            { id: "a", label: "5" },
            { id: "b", label: "10" },
            { id: "c", label: "15" },
            { id: "d", label: "Memory address of x" },
          ],
          correctId: "c",
          explanationCorrect:
            "`p` points to `x`, so `*p = *p + 10` directly modifies `x` from `5` to `15`.",
          explanationWrong:
            "`*p` accesses the value stored at `&x` (which is `x`), changing `x` to `5 + 10 = 15`.",
          explanationCorrectHinglish:
            "Bilkul sahi! `p` `x` ko point kar raha hai, to `*p = *p + 10` seedha `x` ko `15` bana dega!",
          explanationWrongHinglish:
            "`*p` matlab `x` ke andar rakhi value—to `5 + 10 = 15` seedha `x` mein save ho jayega!",
        },
      },
      {
        slug: "c-arrays-malloc-structs",
        title: "Arrays, `struct` & Heap Allocation (`malloc`/`free`)",
        readTime: "7 min",
        difficulty: "Intermediate",
        type: "Interactive",
        codeLanguage: "c",
        expectedOutput: `Sum: 60 | Item: 101`,
        summary:
          "Understand why C array names decay into pointers, how `struct` groups fields, and the golden rule of `malloc` + `free`.",
        keyTakeaways: [
          "`arr[i]` is literally syntactic sugar for `*(arr + i)`.",
          "Every `malloc()` call must have a matching `free()`, and check for `NULL` first.",
          "Never return a pointer to a local stack variable—allocate on the heap or pass an output buffer.",
        ],
        explain: {
          en: {
            definition:
              "C arrays store contiguous blocks accessed via pointer arithmetic (`*(arr + i)`), `struct` groups custom fields, and `malloc`/`free` manually manage runtime heap allocations.",
            whyCreated:
              "Local stack arrays cannot grow dynamically at runtime or outlive a returning function—`malloc`/`free` give systems code full dynamic memory control without garbage collection.",
            summary:
              "In C, arrays sit contiguously in memory (`arr[i]` == `*(arr + i)`), and when you need dynamic size at runtime, `malloc` reserves heap memory that you must explicitly `free`.",
            humanGuide: [
              "When you create `int arr[3] = {10, 20, 30};`, C places those three integers side-by-side in memory. Passing `arr` to a function automatically passes a pointer to `arr[0]`—that's why C functions also need `int n` (the length) passed alongside!",
              "Stack arrays vanish as soon as a function returns. If data needs to outlive the function or its size is unknown until runtime, you request heap space with `malloc(n * sizeof(int))`.",
              "With great power comes responsibility: always check `if (ptr == NULL)` in case RAM is full, call `free(ptr)` once finished, and set `ptr = NULL` so you never hit a dangling-pointer use-after-free bug.",
            ],
            lineByLine: [
              { code: "int *arr = malloc(3 * sizeof(int));", meaning: "Allocates heap bytes for 3 `int` values at runtime." },
              { code: "if (arr == NULL) return 1;", meaning: "Guards against out-of-memory failure before writing to `arr`." },
              { code: "sum += *(arr + i);", meaning: "Pointer arithmetic stepping `i * sizeof(int)` bytes (`arr[i]`)." },
              { code: "free(arr); arr = NULL;", meaning: "Returns heap memory to the OS and prevents dangling-pointer reuse." },
            ],
            productionUseCase: {
              title: "Dynamic Buffers, Redis/SQLite Internals & Game Engines",
              scenario:
                "Systems programs like Redis, SQLite, and video codecs dynamically `malloc`/`realloc` byte buffers for variable-size network frames and carefully pair every allocation with `free` to run for months without leaking a kilobyte.",
              snippet: `uint8_t *pkt = malloc(pkt_len);\nif (!pkt) return -ENOMEM;\n/* ... process pkt ... */\nfree(pkt);`,
            },
            commonMistakes: [
              {
                wrong: "free(arr); printf(\"%d\", arr[0]);  // Use-After-Free security bug!",
                right: "free(arr); arr = NULL;",
                why: "Reading or freeing memory twice causes heap corruption and critical security vulnerabilities (CVE-level use-after-free).",
              },
            ],
            miniTask:
              "Change `malloc(3 * sizeof(int))` to `4` items, set `arr[3] = 40`, and loop `i < 4` so the sum prints `100`.",
            keyTakeaways: [
              "Pass array length `n` explicitly when passing arrays to C functions.",
              "Always check `malloc` return value for `NULL`.",
              "Pair every `malloc`/`calloc` with one `free` to avoid memory leaks.",
            ],
          },
          hinglish: {
            definition:
              "C arrays contiguous memory blocks hain (`arr[i]` == `*(arr + i)`), `struct` multiple fields ko ek record mein jorta hai, aur `malloc`/`free` dynamic heap memory control karte hain.",
            whyCreated:
              "Stack arrays ka size compile-time par fix hota hai aur function khatam hote hi mit jate hain—runtime par dynamic data rakhne aur reuse karne ke liye `malloc`/`free` bane.",
            summary:
              "C mein array elements memory mein bilkul chipak kar rehte hain (`arr[i]` matlab `*(arr + i)`), aur runtime par dynamic size chahiye to `malloc` se heap memory lekar kaam ke baad `free` karna padta hai.",
            humanGuide: [
              "Jab aap `int arr[3] = {10, 20, 30};` banate ho, to function mein `arr` bhejne par sirf pehle element `arr[0]` ka address jata hai—isliye C mein array ke saath `int n` (size) bhi bhejna padta hai.",
              "Function ke local variables function khatam hote hi stack se mit jate hain. Agar aapko runtime par dynamic memory chahiye jo function ke baad bhi rahe, to `malloc(n * sizeof(int))` se heap memory lete hain.",
              "Golden rule: `malloc` ke baad hamesha check karo `if (ptr == NULL)`, kaam khatam hone par `free(ptr)` zaroor chalao (warna memory leak!), aur `ptr = NULL` kar do.",
            ],
            lineByLine: [
              { code: "int *arr = malloc(3 * sizeof(int));", meaning: "Runtime par heap memory mein 3 integers ke liye jagah reserve ki." },
              { code: "if (arr == NULL) return 1;", meaning: "RAM full hone par crash se bachne ke liye NULL guard." },
              { code: "sum += *(arr + i);", meaning: "Pointer arithmetic se `arr[i]` ko memory se read kiya." },
              { code: "free(arr); arr = NULL;", meaning: "Heap memory OS ko wapas ki aur pointer ko safely `NULL` kiya." },
            ],
            productionUseCase: {
              title: "Redis / SQLite Buffers & Packet Decoding",
              scenario:
                "Redis aur SQLite jaise C engines runtime par `malloc`/`realloc` se dynamic packet ya page buffers banate hain aur har allocation ko strictly `free()` karte hain taaki server mahino tak bina memory leak chale.",
              snippet: `uint8_t *pkt = malloc(pkt_len);\nif (!pkt) return -ENOMEM;\n/* ... process pkt ... */\nfree(pkt);`,
            },
            commonMistakes: [
              {
                wrong: "free(arr); printf(\"%d\", arr[0]);  // Use-After-Free crash!",
                right: "free(arr); arr = NULL;",
                why: "`free()` ke baad memory dobara read/free karne par heap corrupt ho jata hai (bada security bug!).",
              },
            ],
            miniTask:
              "`malloc(4 * sizeof(int))` karke `arr[3] = 40;` aur `i < 4` update karke Run karo (`Sum: 100`).",
            keyTakeaways: [
              "C functions ko array ke saath `size` alag se pass karna hota hai.",
              "`malloc` NULL return kar sakta hai—hamesha check karo.",
              "Har `malloc` ka ek `free` hona zaroori hai warna memory leak hoga.",
            ],
          },
        },
        codeExample: `#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct {\n    int id;\n} Item;\n\nint main() {\n    int *arr = malloc(3 * sizeof(int));\n    if (arr == NULL) return 1;\n    arr[0] = 10; arr[1] = 20; arr[2] = 30;\n\n    int sum = 0;\n    for (int i = 0; i < 3; i++) sum += *(arr + i);\n\n    Item item = { .id = 101 };\n    printf("Sum: %d | Item: %d\\n", sum, item.id);\n\n    free(arr);\n    arr = NULL;\n    return 0;\n}`,
        quiz: {
          prompt: "Quick Check: Pointer arithmetic `*(arr + 2)`",
          code: `int arr[4] = {5, 10, 15, 20};\nprintf("%d", *(arr + 2));`,
          options: [
            { id: "a", label: "7" },
            { id: "b", label: "10" },
            { id: "c", label: "15" },
            { id: "d", label: "20" },
          ],
          correctId: "c",
          explanationCorrect:
            "`arr + 2` advances by 2 `int` elements to index 2, so `*(arr + 2)` is `arr[2]` which equals `15`.",
          explanationWrong:
            "Pointer arithmetic scales automatically by `sizeof(int)`, so `*(arr + 2)` equals `arr[2] = 15`.",
          explanationCorrectHinglish:
            "Bilkul sahi! `*(arr + 2)` ka matlab seedha `arr[2]` hota hai, yani `15`!",
          explanationWrongHinglish:
            "C mein `arr + 2` 2 bytes nahi, balki 2 integers aage badhta hai—yani `arr[2] = 15`!",
        },
      },
      ...EXTRA_C_LESSONS,
    ],
  },
];

export const CPP_MODULES: ModuleItem[] = [
  {
    id: "cpp-modern-stl",
    title: "Module 1: Modern C++ References, Vectors & STL",
    description:
      "Write fast, safe C++ with references (`&`), `std::vector`, `unordered_map`, and `std::sort`.",
    status: "in_progress",
    lessons: [
      {
        slug: "cpp-references-vectors",
        title: "References (`&`), `const&` & `std::vector`",
        readTime: "6 min",
        difficulty: "Beginner",
        type: "Interactive",
        codeLanguage: "cpp",
        expectedOutput: `Sum: 100 | Last: 40`,
        summary:
          "Avoid expensive copies by passing `const vector<int>&`, use `&` references safely, and let `std::vector` manage heap memory via RAII.",
        keyTakeaways: [
          "`const vector<int>& nums` passes zero-copy read-only access—essential for competitive coding & prod C++.",
          "Unlike C pointers, a C++ reference (`int& r = x;`) cannot be null or reseated.",
          "`std::vector` auto-frees its memory when it goes out of scope (RAII)—no manual `free()` needed!",
        ],
        explain: {
          en: {
            definition:
              "A C++ reference (`T&` / `const T&`) is a non-null alias to an existing object, while `std::vector` is an RAII dynamic array that auto-manages heap memory.",
            whyCreated:
              "Raw C pointers risked null crashes and `malloc`/`free` leaked RAM; C++ added safe references for zero-copy calls (`const&`) and `std::vector` to clean up memory automatically.",
            summary:
              "Modern C++ replaces raw C pointers and `malloc`/`free` with references (`&`, `const&`) and `std::vector`, giving you C-level speed with automatic memory safety.",
            humanGuide: [
              "In C++, writing `int sumAll(vector<int> nums)` makes a full copy of the entire vector every time you call the function! On 100,000 numbers, that destroys performance (TLE in contests!).",
              "The fix is one character: `int sumAll(const vector<int>& nums)`. Adding `&` passes by reference (zero copy), and `const` promises you won't accidentally mutate the caller's vector.",
              "Best of all, `std::vector` follows RAII: when the function ends, `vector`'s destructor automatically frees its heap memory—zero leaks!",
            ],
            lineByLine: [
              { code: "int totalSum(const vector<int>& nums)", meaning: "Passes `nums` by `const` reference—O(1) zero-copy read access." },
              { code: "for (int x : nums) s += x;", meaning: "Clean range-based loop over every element without off-by-one bugs." },
              { code: "nums.push_back(40);", meaning: "Appends `40` dynamically in amortized O(1) time (`vector` auto-resizes + auto-frees)." },
            ],
            productionUseCase: {
              title: "High-Frequency Trading, Game Engines & Large Graph Traversals",
              scenario:
                "Whether passing adjacency lists in DFS or 3D vertex meshes in Unreal Engine, C++ functions pass `const vector<T>&` everywhere so megabytes of memory are never cloned per call, while RAII guarantees zero leaks.",
              snippet: `void dfs(int node, const vector<vector<int>>& adj, vector<bool>& vis);`,
            },
            commonMistakes: [
              {
                wrong: "void solve(vector<int> grid) { ... }  // copies entire vector every call -> TLE!",
                right: "void solve(const vector<int>& grid) { ... }",
                why: "Pass-by-value copies every element inside `grid` on every function/recursion call; `const&` keeps it instant O(1).",
              },
            ],
            miniTask:
              "Write a `void doubleAll(vector<int>& nums)` helper using a non-const reference `&` to double each value in place!",
            keyTakeaways: [
              "Always pass large objects/vectors as `const T&` when reading, or `T&` when mutating.",
              "Prefer `std::vector` over raw `new[]` / `delete[]`.",
              "Range-based `for (int x : nums)` is clean and fast.",
            ],
          },
          hinglish: {
            definition:
              "C++ reference (`const&`) existing object ka safe zero-copy alias hai, aur `std::vector` ek RAII dynamic array hai jo scope exit par memory khud free karta hai.",
            whyCreated:
              "Raw C pointers mein NULL crash aur `malloc`/`free` mein memory leaks hote the—C++ ne fast zero-copy pass-by-reference (`const&`) aur leak-free `std::vector` diye.",
            summary:
              "Modern C++ mein raw pointers aur `malloc`/`free` ki jagah references (`const&`) aur `std::vector` use karte hain—C jaisi speed ke saath automatic memory cleanup!",
            humanGuide: [
              "C++ mein agar aap `int sum(vector<int> nums)` likhte ho, to har call par poori vector copy hoti hai! 1 lakh elements par code slow hokar TLE maar dega.",
              "Bas ek `&` aur `const` laga do: `int sum(const vector<int>& nums)`. Isse koi copy nahi banti (zero-copy fast!), aur `const` guarantee deta hai ki function galti se original vector modify nahi karega.",
              "Aur `std::vector` RAII follow karta hai—yani scope khatam hote hi uski memory apne aap free ho jati hai, manual `delete` ki tension nahi!",
            ],
            lineByLine: [
              { code: "int totalSum(const vector<int>& nums)", meaning: "`const&` se zero-copy read-only vector pass hua." },
              { code: "for (int x : nums) s += x;", meaning: "Clean range-based loop bina index errors ke." },
              { code: "nums.push_back(40);", meaning: "`vector` khud size badhata hai aur `main` end par memory khud free karta hai." },
            ],
            productionUseCase: {
              title: "Game Engines, HFT Systems & Fast DFS Adjacency Lists",
              scenario:
                "C++ backend engines aur competitive DFS solutions mein `const vector<vector<int>>& adj` pass hota hai taaki recursion ke har call par poora graph memory mein copy na ho!",
              snippet: `void dfs(int node, const vector<vector<int>>& adj, vector<bool>& vis);`,
            },
            commonMistakes: [
              {
                wrong: "int solve(vector<int> grid) { ... }  // har call par copy -> slow TLE!",
                right: "int solve(const vector<int>& grid) { ... }",
                why: "Bina `&` ke poori `vector` har function call par duplicate hoti hai.",
              },
            ],
            miniTask:
              "`for (int& x : nums) x *= 2;` lagakar `main()` mein vector ke saare elements double karke Run karo!",
            keyTakeaways: [
              "Read-only ke liye `const vector<int>&`, mutate karne ke liye `vector<int>&` pass karo.",
              "Manual `new`/`delete` ke bajaye `std::vector` use karo.",
              "`for (int x : nums)` clean range-based loop hai.",
            ],
          },
        },
        codeExample: `#include <iostream>\n#include <vector>\nusing namespace std;\n\nint totalSum(const vector<int>& nums) {\n    int s = 0;\n    for (int x : nums) s += x;\n    return s;\n}\n\nint main() {\n    vector<int> nums = {10, 20, 30};\n    nums.push_back(40);\n    cout << "Sum: " << totalSum(nums) << " | Last: " << nums.back() << "\\n";\n    return 0;\n}`,
        quiz: {
          prompt: "Quick Check: Why use `const vector<int>&`?",
          code: `void inspect(const vector<int>& v);`,
          options: [
            { id: "a", label: "It copies the vector twice for safety" },
            {
              id: "b",
              label: "Zero-copy pass-by-reference while preventing accidental edits",
            },
            { id: "c", label: "It converts vector into a linked list" },
            { id: "d", label: "It sorts the vector automatically" },
          ],
          correctId: "b",
          explanationCorrect:
            "`&` avoids copying the vector in memory, and `const` prevents `inspect` from modifying it.",
          explanationWrong:
            "`const &` gives O(1) pass-by-reference speed without allowing modifications.",
          explanationCorrectHinglish:
            "Bilkul sahi! `&` copy hone se bachata hai (fast!) aur `const` accidental edits se rokta hai!",
          explanationWrongHinglish:
            "`const vector<int>&` bina copy banaye reference bhejta hai aur andar se edit hone se bhi rokta hai!",
        },
      },
      {
        slug: "cpp-stl-maps-algorithms",
        title: "`unordered_map`, `std::sort` & Lambda Comparators",
        readTime: "6 min",
        difficulty: "Intermediate",
        type: "Interactive",
        codeLanguage: "cpp",
        expectedOutput: `Sorted: 1 2 5 9\nFreq of 5: 1`,
        summary:
          "Solve DSA and production problems cleanly using STL `unordered_map`, `std::sort`, and inline C++ lambda comparators.",
        keyTakeaways: [
          "`std::sort(v.begin(), v.end())` runs in O(n log n) using Introsort.",
          "`unordered_map` gives O(1) average lookup; `map` keeps keys sorted in O(log n).",
          "Beware `mp[key]` in `unordered_map` inserts `0` if `key` is missing; use `.count()` or `.find()` to check without inserting.",
        ],
        explain: {
          en: {
            definition:
              "STL (`unordered_map`, `std::sort`) supplies standard O(1) hash maps and O(n log n) sorting algorithms customizable with inline C++ lambda comparators.",
            whyCreated:
              "Re-implementing quicksort or hash buckets on every project was slow and bug-prone; C++ STL ships production-hardened generic containers and algorithms out of the box.",
            summary:
              "C++ STL gives you battle-tested algorithms (`std::sort`, `binary_search`) and containers (`unordered_map`, `set`) so you never reinvent sorting or hash tables.",
            humanGuide: [
              "Need custom sorting, like sorting pairs by second value descending? Just pass a C++ lambda right into `sort`: `sort(v.begin(), v.end(), [](auto& a, auto& b) { return a.second > b.second; });`.",
              "When counting frequencies, `unordered_map<int, int> freq;` lets you write `freq[x]++` cleanly in O(1) average time. Just remember one subtle C++ gotcha: checking `if (freq[missing] == 0)` actually CREATES a `missing: 0` entry inside the map! Use `if (freq.count(key))` when you only want to peek.",
            ],
            lineByLine: [
              { code: "sort(v.begin(), v.end());", meaning: "Sorts elements in place in O(n log n) time using Introsort." },
              { code: "unordered_map<int, int> freq; for (int x : v) freq[x]++;", meaning: "Counts frequency in O(1) average time per element." },
              { code: "freq.count(5) ? freq[5] : 0", meaning: "Checks key existence safely without inserting missing keys into `freq`." },
            ],
            productionUseCase: {
              title: "Search Ranking, Request Deduplication & Latency Telemetry",
              scenario:
                "C++ backend services rank top results using `std::sort` / `nth_element` with lambda comparators and track per-endpoint hit counts inside `unordered_map` without hand-rolling hash tables.",
              snippet: `sort(jobs.begin(), jobs.end(), [](const auto& a, const auto& b) {\n    return a.priority > b.priority;\n});`,
            },
            commonMistakes: [
              {
                wrong: "if (mp[key] > 0)  // inserts `key: 0` if missing, bloating memory & size!",
                right: "if (auto it = mp.find(key); it != mp.end() && it->second > 0)",
                why: "`operator[]` allocates a default entry whenever `key` does not exist; `.find()` / `.count()` checks read-only.",
              },
            ],
            miniTask:
              "Sort `v` in descending order by passing `[](int a, int b) { return a > b; }` to `sort(...)`!",
            keyTakeaways: [
              "Pass lambdas to `std::sort` for custom orderings in O(n log n).",
              "Use `unordered_map` for O(1) hashing, `map` when sorted key order matters.",
              "Use `.find()` / `.count()` instead of `[]` when checking existence.",
            ],
          },
          hinglish: {
            definition:
              "C++ STL (`unordered_map`, `std::sort`) O(1) hash lookup aur O(n log n) sorting algorithms deta hai jinko lambda comparators se customize kiya ja sakta hai.",
            whyCreated:
              "Har project mein khud se sorting ya hash table likhna time waste aur bug-prone tha—isliye fast, reusable containers aur algorithms ke liye C++ STL bana.",
            summary:
              "C++ STL ke `std::sort`, `unordered_map`, aur lambda comparators se aap DSA aur production problems bina wheel reinvent kiye super fast solve kar sakte ho.",
            humanGuide: [
              "Agar custom order mein sort karna ho (jaise descending order ya pair ke 2nd item par), to `sort` ke andar seedha lambda de do: `sort(v.begin(), v.end(), [](int a, int b) { return a > b; });`.",
              "Frequency count karne ke liye `unordered_map<int, int> freq;` O(1) average time deta hai—`freq[x]++` seedha kaam karta hai. Bas ek dhyan rakhne wali baat: agar aap sirf check karne ke liye `freq[missing]` likh doge, to map ke andar `missing -> 0` insert ho jayega! Sirf check karne ke liye `.count(key)` ya `.find(key)` use karo.",
            ],
            lineByLine: [
              { code: "sort(v.begin(), v.end());", meaning: "O(n log n) mein in-place array sort kiya." },
              { code: "unordered_map<int, int> freq; for (int x : v) freq[x]++;", meaning: "O(1) hash lookup se frequency count ki." },
              { code: "freq.count(5) ? freq[5] : 0", meaning: "Bina extra key insert kiye safely count check kiya." },
            ],
            productionUseCase: {
              title: "Search Ranking & Fast Frequency Analytics",
              scenario:
                "Real-time C++ ranking engines custom lambda comparators ke saath `std::sort` chalate hain aur `unordered_map` mein bina duplicate entries banaye fast hash counters maintain karte hain.",
              snippet: `sort(jobs.begin(), jobs.end(), [](const auto& a, const auto& b) {\n    return a.priority > b.priority;\n});`,
            },
            commonMistakes: [
              {
                wrong: "if (mp[key] > 0)  // missing key par map mein 0 entry bana dega!",
                right: "if (mp.count(key) && mp[key] > 0)  // ya mp.find(key)",
                why: "`[]` read-only check mein bhi missing key insert kar deta hai—check ke liye hamesha `.count()` / `.find()` lagao.",
              },
            ],
            miniTask:
              "`sort(v.begin(), v.end(), [](int a, int b) { return a > b; });` karke descending order print karo!",
            keyTakeaways: [
              "Custom sorting ke liye `std::sort` ke saath lambda comparator best hai.",
              "O(1) lookup ke liye `unordered_map`; sorted keys ke liye `map`.",
              "Key existence check karne ke liye `.count()` / `.find()` use karo, `[]` nahi.",
            ],
          },
        },
        codeExample: `#include <algorithm>\n#include <iostream>\n#include <unordered_map>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> v = {5, 1, 9, 2};\n    sort(v.begin(), v.end());\n\n    unordered_map<int, int> freq;\n    for (int x : v) freq[x]++;\n\n    cout << "Sorted:";\n    for (int x : v) cout << " " << x;\n    cout << "\\nFreq of 5: " << (freq.count(5) ? freq[5] : 0) << "\\n";\n    return 0;\n}`,
        quiz: {
          prompt: "Quick Check: `unordered_map` existence check",
          code: `unordered_map<string, int> mp;\nif (mp["ghost"] == 0) { /* ... */ }\ncout << mp.size();`,
          options: [
            { id: "a", label: "0" },
            { id: "b", label: "1" },
            { id: "c", label: "Throws out_of_range" },
            { id: "d", label: "Undefined behavior" },
          ],
          correctId: "b",
          explanationCorrect:
            "Accessing `mp['ghost']` via `operator[]` automatically inserts `'ghost': 0`, increasing `mp.size()` to `1`!",
          explanationWrong:
            "In C++, `mp['ghost']` inserts a default `0` entry if missing! Use `mp.count('ghost')` to avoid mutating the map.",
          explanationCorrectHinglish:
            "Bilkul sahi! `mp['ghost']` check karte waqt map mein `'ghost': 0` insert kar deta hai—isliye size `1` ho jayega!",
          explanationWrongHinglish:
            "C++ `unordered_map` mein `[]` missing key ko khud insert kar deta hai, isliye size `1` ho jayega (`.count()` se bach sakte ho)!",
        },
      },
      ...EXTRA_CPP_LESSONS,
    ],
  },
];

export const EXTRA_MYSQL_LESSONS: ModuleItem[] = [
  {
    id: "mysql-queries-indexes",
    title: "Module 2: `WHERE` vs `GROUP BY` & B-Tree Indexes",
    description:
      "Master SQL query execution order, aggregations (`HAVING`), and fast B-Tree indexing.",
    status: "upcoming",
    lessons: [
      {
        slug: "mysql-where-groupby-having",
        title: "`WHERE` vs `GROUP BY` vs `HAVING`",
        readTime: "6 min",
        difficulty: "Beginner",
        type: "Interactive",
        codeLanguage: "sql",
        expectedOutput: `user_id | total_spent\n--------+------------\n1       | 1499\n3       | 1200`,
        summary:
          "Understand MySQL's logical execution order so you know exactly when to filter rows with `WHERE` vs groups with `HAVING`.",
        keyTakeaways: [
          "Execution order: `FROM` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `ORDER BY`.",
          "`WHERE` filters individual rows BEFORE grouping (cannot use `SUM()` or `COUNT()`).",
          "`HAVING` filters aggregated groups AFTER `GROUP BY`.",
        ],
        explain: {
          en: {
            definition:
              "`WHERE` filters individual rows before grouping, `GROUP BY` aggregates rows into group summaries, and `HAVING` filters those aggregated groups (`SUM()`, `COUNT()`).",
            whyCreated:
              "SQL needed a distinct post-aggregation filter (`HAVING`) because `WHERE` runs before `GROUP BY` when totals like `SUM(amount)` do not exist yet.",
            summary:
              "Remember one rule and SQL aggregations click forever: `WHERE` filters raw rows before grouping; `HAVING` filters grouped totals after `GROUP BY`.",
            humanGuide: [
              "Ever tried writing `WHERE SUM(amount) > 1000` in MySQL and got a syntax error? That's because SQL runs `WHERE` BEFORE `GROUP BY`—at the moment `WHERE` runs, no groups or sums exist yet!",
              "Think of it like sorting school exam papers: first `WHERE` throws out absent students' papers (raw row filter). Next `GROUP BY` bundles papers by classroom and computes `AVG(marks)`. Finally, `HAVING AVG(marks) > 80` keeps only the top classrooms!",
              "Bonus performance tip: always put non-aggregate filters (like `status = 'paid'`) inside `WHERE`, not `HAVING`, so MySQL discards unwanted rows early before grouping.",
            ],
            lineByLine: [
              { code: "WHERE status = 'paid'", meaning: "Filters individual rows BEFORE grouping so cancelled/pending rows never enter `SUM()`." },
              { code: "GROUP BY user_id", meaning: "Merges all paid rows belonging to the same `user_id` into one bucket." },
              { code: "HAVING SUM(amount) > 1000", meaning: "Keeps only user groups whose aggregated total exceeds `1000`." },
              { code: "ORDER BY total_spent DESC", meaning: "Sorts the final summary rows from highest spender to lowest." },
            ],
            productionUseCase: {
              title: "VIP Customer Dashboards & Fraud Velocity Alerts",
              scenario:
                "Finance analytics dashboards compute monthly spend per merchant with `WHERE created_at >= ... GROUP BY merchant_id HAVING SUM(amount) > 100000`, and fraud engines flag accounts exceeding 5 failed payments in 10 minutes via `HAVING COUNT(*) > 5`.",
              snippet: `SELECT card_hash, COUNT(*) AS failures\nFROM payments\nWHERE status = 'failed' AND created_at > NOW() - INTERVAL 10 MINUTE\nGROUP BY card_hash\nHAVING COUNT(*) >= 5;`,
            },
            commonMistakes: [
              {
                wrong: "SELECT user_id, SUM(amount) FROM orders WHERE SUM(amount) > 1000 GROUP BY user_id;",
                right: "SELECT user_id, SUM(amount) FROM orders GROUP BY user_id HAVING SUM(amount) > 1000;",
                why: "`WHERE` executes before `GROUP BY`, so aggregate functions (`SUM`, `COUNT`, `AVG`) are invalid inside `WHERE`.",
              },
            ],
            miniTask:
              "Open this query in the SQL Compiler and add `AND amount > 0` inside `WHERE` while lowering `HAVING SUM(amount) > 500`.",
            keyTakeaways: [
              "Filter rows early in `WHERE`; filter `COUNT()`/`SUM()` results in `HAVING`.",
              "Never use an alias defined in `SELECT` inside `WHERE` (since `SELECT` runs later).",
              "`GROUP BY` collapses many rows into one summary row per group.",
            ],
          },
          hinglish: {
            definition:
              "`WHERE` grouping se pehle ek-ek row filter karta hai, `GROUP BY` rows ke groups banata hai, aur `HAVING` un groups ke `SUM()`/`COUNT()` par filter lagata hai.",
            whyCreated:
              "Kyunki `WHERE` grouping se pehle chalta hai aur tab `SUM()` calculate nahi hota, SQL mein aggregated results filter karne ke liye alag se `HAVING` clause banaya gaya.",
            summary:
              "Bas ek simple rule yaad rakho: `WHERE` grouping se PEHLE ek-ek row filter karta hai, aur `HAVING` grouping ke BAAD `SUM()`/`COUNT()` par filter lagata hai!",
            humanGuide: [
              "Kabhi MySQL mein `WHERE SUM(amount) > 1000` likhne par error aaya hai? Aisa isliye kyunki MySQL pehle `WHERE` chalata hai aur `GROUP BY` baad mein! Jab `WHERE` chal raha hota hai tab `SUM()` bana hi nahi hota.",
              "Isko aise samjho: pehle `WHERE` bekaar ya cancelled orders ki rows nikaal deta hai. Phir `GROUP BY user_id` har user ke orders ki gaddi banakar `SUM(amount)` nikalta hai. Aakhir mein `HAVING SUM(amount) > 1000` sirf bade customers ko rakhta hai!",
              "Performance tip: jo filter bina `SUM`/`COUNT` ke lag sake (jaise `status = 'paid'`), usse hamesha `WHERE` mein rakho taaki MySQL ko kam data group karna pade.",
            ],
            lineByLine: [
              { code: "WHERE status = 'paid'", meaning: "Grouping se pehle sirf paid orders filter kiye taaki unpaid rows skip ho jayein." },
              { code: "GROUP BY user_id", meaning: "Ek hi `user_id` wale saare orders ko ek group banaya." },
              { code: "HAVING SUM(amount) > 1000", meaning: "Sirf un users ko rakha jinka total spend `1000` se upar gaya." },
              { code: "ORDER BY total_spent DESC", meaning: "Top spending customers ko sabse upar sort kiya." },
            ],
            productionUseCase: {
              title: "VIP Billing Analytics & Fraud Alert Queries",
              scenario:
                "Company dashboards mahine ke top customers `WHERE status='paid' GROUP BY user_id HAVING SUM(amount) > 50000` se nikalte hain, aur fraud systems `HAVING COUNT(*) >= 5` se rapid failed payments pakadte hain.",
              snippet: `SELECT card_hash, COUNT(*) AS failures\nFROM payments\nWHERE status = 'failed' AND created_at > NOW() - INTERVAL 10 MINUTE\nGROUP BY card_hash\nHAVING COUNT(*) >= 5;`,
            },
            commonMistakes: [
              {
                wrong: "WHERE SUM(amount) > 1000 GROUP BY user_id;  -- SQL Syntax Error!",
                right: "GROUP BY user_id HAVING SUM(amount) > 1000;",
                why: "`WHERE` grouping se pehle chalta hai isliye usme `SUM()`/`COUNT()` allowed nahi hote.",
              },
            ],
            miniTask:
              "Is query ko SQL Compiler mein khol kar ek `orders` table ke saath `HAVING COUNT(*) >= 2` test karke dekho!",
            keyTakeaways: [
              "Raw rows ke liye `WHERE`; aggregated totals (`SUM`, `COUNT`) ke liye `HAVING`.",
              "Order yaad rakho: `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`.",
              "`WHERE` mein early filtering karne se query fast chalti hai.",
            ],
          },
        },
        codeExample: `CREATE TABLE orders (id INT PRIMARY KEY, user_id INT, status TEXT, amount INT);\nINSERT INTO orders VALUES (1, 1, 'paid', 800), (2, 1, 'paid', 699), (3, 2, 'cancelled', 1500), (4, 3, 'paid', 1200);\n\n-- Find paid customers who spent more than 1000 total\nSELECT user_id, SUM(amount) AS total_spent\nFROM orders\nWHERE status = 'paid'\nGROUP BY user_id\nHAVING SUM(amount) > 1000\nORDER BY total_spent DESC;`,
        quiz: {
          prompt: "Quick Check: Filtering on `COUNT(*) > 5`",
          code: `SELECT city, COUNT(*) AS users_count\nFROM users\n-- Which clause filters cities with > 5 users?\nGROUP BY city;`,
          options: [
            { id: "a", label: "WHERE COUNT(*) > 5" },
            { id: "b", label: "HAVING COUNT(*) > 5" },
            { id: "c", label: "ORDER BY COUNT(*) > 5" },
            { id: "d", label: "JOIN COUNT(*) > 5" },
          ],
          correctId: "b",
          explanationCorrect:
            "`COUNT(*)` is an aggregate computed during `GROUP BY`, so only `HAVING` can filter on it!",
          explanationWrong:
            "`WHERE` runs before `GROUP BY` and cannot see aggregate functions like `COUNT(*)`; use `HAVING`.",
          explanationCorrectHinglish:
            "Bilkul sahi! `COUNT(*)` `GROUP BY` ke baad calculate hota hai, isliye us par sirf `HAVING` filter lag sakta hai!",
          explanationWrongHinglish:
            "`WHERE` mein `COUNT(*)` allow nahi hota kyunki woh grouping se pehle chalta hai—`HAVING COUNT(*) > 5` sahi hai!",
        },
      },
      {
        slug: "mysql-btree-indexes",
        title: "MySQL B-Tree Indexes & `EXPLAIN`",
        readTime: "6 min",
        difficulty: "Intermediate",
        type: "Interactive",
        codeLanguage: "sql",
        previewOnly: true,
        expectedOutput: `type: ref | key: idx_users_email | rows: 1 (instead of 1,000,000!)`,
        summary:
          "Turn 2-second full-table scans into 1ms lookups using B-Tree indexes, composite index ordering, and `EXPLAIN`.",
        keyTakeaways: [
          "Without an index, MySQL reads every row (`type: ALL`, O(n) full table scan).",
          "A B-Tree index narrows 1,000,000 rows down in ~3–4 tree hops (O(log n)).",
          "Composite index `(a, b)` speeds up queries on `(a)` and `(a, b)`, NOT `(b)` alone (leftmost prefix rule).",
        ],
        explain: {
          en: {
            definition:
              "A B-Tree Index is a balanced sorted lookup structure maintained alongside a table so `EXPLAIN`-verified queries jump to matching rows in O(log n) instead of O(n).",
            whyCreated:
              "Scanning millions of unindexed disk rows on every login (`WHERE email = ...`) collapses database throughput; B-Tree indexes cut lookups from millions of reads to ~3 hops.",
            summary:
              "A MySQL B-Tree index works like the index at the back of a textbook—jumping straight to the right page in O(log n) instead of reading all 1,000 pages.",
            humanGuide: [
              "Imagine a `users` table with 1 million rows and a login query `WHERE email = 'aarav@mail.com'`. Without an index on `email`, MySQL checks row 1, row 2, ..., row 1,000,000 every time someone logs in!",
              "Adding `CREATE INDEX idx_users_email ON users(email);` builds a balanced B-Tree sorted by email. Now `EXPLAIN` shows `rows: 1` instead of `1,000,000`!",
              "Two production rules for indexes: (1) don't index every column blindly (indexes slow down `INSERT`/`UPDATE`), and (2) watch the leftmost prefix rule on composite indexes—an index on `(org_id, created_at)` helps `WHERE org_id = 5`, but NOT `WHERE created_at > ...` by itself.",
            ],
            lineByLine: [
              { code: "CREATE INDEX idx_users_email ON users(email);", meaning: "Builds a sorted B-Tree structure on `email` so lookups skip full table scans." },
              { code: "EXPLAIN SELECT id, name FROM users WHERE email = ...", meaning: "Asks MySQL's query planner to print execution plan (`type`, `key`, `rows`) without running blindly." },
            ],
            productionUseCase: {
              title: "Killing 4-Second Production Queries on SaaS Dashboards",
              scenario:
                "Most production database CPU spikes happen when a growing table crosses 500k rows without an index on a foreign key (`org_id`) or `email`. Running `EXPLAIN` spots `type: ALL`, and adding one composite index `(org_id, created_at)` cuts CPU from 95% to 3%.",
              snippet: `CREATE INDEX idx_orders_org_date ON orders(org_id, created_at DESC);`,
            },
            commonMistakes: [
              {
                wrong: "WHERE LOWER(email) = 'aarav@mail.com'  -- function on column disables B-Tree index!",
                right: "Store normalized lowercase emails and query `WHERE email = 'aarav@mail.com'`",
                why: "Wrapping an indexed column in a function (`LOWER(col)`, `YEAR(created_at)`) forces MySQL back to an O(n) full table scan!",
              },
            ],
            miniTask:
              "Try running `CREATE INDEX` + `EXPLAIN QUERY PLAN SELECT ...` inside the online SQL Compiler to inspect SQLite's index plan live!",
            keyTakeaways: [
              "Always run `EXPLAIN` on slow queries to spot `type: ALL` full scans.",
              "B-Tree index lookups take O(log n) instead of O(n).",
              "Composite index `(col1, col2)` requires `col1` to be used first (leftmost prefix).",
            ],
          },
          hinglish: {
            definition:
              "MySQL B-Tree Index ek sorted tree structure hai jo query planner (`EXPLAIN`) ko O(n) full scan ki jagah O(log n) mein exact row dhoondhne deta hai.",
            whyCreated:
              "Bina index ke 10 lakh rows scan karne mein database server hang ho jata tha—login aur filter queries ko millisecond mein chalane ke liye B-Tree indexes aur `EXPLAIN` bane.",
            summary:
              "MySQL ka B-Tree index kisi kitaab ke aakhri page par diye index jaisa hota hai—10 lakh rows ek-ek karke padhne ke bajaye seedha 3-4 steps (O(log n)) mein record par pahuncha deta hai.",
            humanGuide: [
              "Maan lo `users` table mein 10 lakh rows hain aur login query chal rahi hai `WHERE email = 'aarav@mail.com'`. Agar `email` par index nahi hai, to har login par MySQL poori 10 lakh rows scan karega (`type: ALL`)!",
              "`CREATE INDEX idx_users_email ON users(email);` lagate hi MySQL email ke hisaab se ek sorted B-Tree bana leta hai—ab `EXPLAIN` chalane par `rows: 1` dikhega aur query 1 millisecond mein chalegi!",
              "2 production rules: (1) Har column par index mat lagao kyunki isse `INSERT`/`UPDATE` slow hote hain; (2) Composite index `(org_id, created_at)` mein pehla column (`org_id`) query mein hona zaroori hai (leftmost prefix rule).",
            ],
            lineByLine: [
              { code: "CREATE INDEX idx_users_email ON users(email);", meaning: "`email` par sorted B-Tree index banaya taaki fast O(log n) lookup ho." },
              { code: "EXPLAIN SELECT id, name FROM users WHERE email = ...", meaning: "Query chalne ka plan (`type`, `key`, `rows`) inspect kiya." },
            ],
            productionUseCase: {
              title: "Production DB CPU 95% Se 3% Par Laana",
              scenario:
                "Jab SaaS app ki `orders` table 5 lakh rows cross karti hai to slow `WHERE org_id = ?` queries DB hang kar deti hain. `EXPLAIN` se `type: ALL` pakad kar `(org_id, created_at)` composite index lagate hi latency 4s se 2ms par aa jati hai.",
              snippet: `CREATE INDEX idx_orders_org_date ON orders(org_id, created_at DESC);`,
            },
            commonMistakes: [
              {
                wrong: "WHERE YEAR(created_at) = 2026  -- indexed column par function lagane se index bypass!",
                right: "WHERE created_at >= '2026-01-01' AND created_at < '2027-01-01'",
                why: "Indexed column par function (`LOWER()`, `YEAR()`) lagane se B-Tree index use nahi ho pata aur full table scan hota hai!",
              },
            ],
            miniTask:
              "SQL Compiler khol kar `EXPLAIN QUERY PLAN SELECT ...` ke saath index test karo!",
            keyTakeaways: [
              "Slow queries par `EXPLAIN` chalakar `type: ALL` (full scan) pakdo.",
              "B-Tree index lookup O(log n) hota hai, O(n) nahi.",
              "Composite index `(a, b)` sirf `a` ya `(a, b)` par kaam karta hai, akela `b` par nahi.",
            ],
          },
        },
        codeExample: `-- Create an index for fast login lookups\nCREATE INDEX idx_users_email ON users(email);\n\n-- Verify MySQL uses the index instead of scanning every row\nEXPLAIN SELECT id, name FROM users WHERE email = 'aarav@mail.com';`,
        quiz: {
          prompt: "Quick Check: Composite index `(city, age)`",
          code: `CREATE INDEX idx_city_age ON users(city, age);\n-- Which query CANNOT use idx_city_age efficiently via leftmost prefix?`,
          options: [
            { id: "a", label: "WHERE city = 'Delhi'" },
            { id: "b", label: "WHERE city = 'Delhi' AND age > 21" },
            { id: "c", label: "WHERE age > 21" },
            { id: "d", label: "WHERE city = 'Mumbai' AND age = 25" },
          ],
          correctId: "c",
          explanationCorrect:
            "Because `city` is the leftmost column in `(city, age)`, filtering on `age` alone skips the leftmost prefix and cannot use the B-Tree lookup effectively.",
          explanationWrong:
            "The leftmost prefix rule means `(city, age)` works for `city` or `(city, age)`, not `age` alone.",
          explanationCorrectHinglish:
            "Bilkul sahi! `(city, age)` index mein `city` pehla column hai—akela `WHERE age > 21` leftmost prefix rule ke bina is index ka poora fayda nahi utha sakta!",
          explanationWrongHinglish:
            "Leftmost prefix rule yaad rakho: `(city, age)` index tabhi use hoga jab `city` condition mein ho—akela `age` par nahi!",
        },
      },
      ...EXTRA_MYSQL_COURSES_2,
    ],
  },
];
