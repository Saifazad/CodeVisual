import { PYTHON_CORE_MODULES } from "@/data/pythonCourse";
import { PYTHON_ADVANCED_MODULES } from "@/data/pythonAdvancedCourse";
import {
  C_MODULES,
  CPP_MODULES,
  EXTRA_MYSQL_LESSONS,
  JAVA_MODULES,
  JAVASCRIPT_MODULES,
} from "@/data/multiLangCourses";
import type {
  LessonItem,
  ModuleItem,
  PracticeProblem,
  TrackItem,
} from "@/data/types";

export type {
  CodeLanguage,
  LessonExplanation,
  LessonItem,
  LessonQuiz,
  ModuleItem,
  PracticeProblem,
  PracticeTestCase,
  TrackItem,
  VisualizerId,
} from "@/data/types";

const PYTHON_MODULES: ModuleItem[] = [
  ...PYTHON_CORE_MODULES,
  ...PYTHON_ADVANCED_MODULES,
];

const countLessons = (mods: ModuleItem[]) =>
  mods.reduce((sum, mod) => sum + mod.lessons.length, 0);

const PYTHON_LESSON_COUNT = countLessons(PYTHON_MODULES);
const JS_LESSON_COUNT = countLessons(JAVASCRIPT_MODULES);
const JAVA_LESSON_COUNT = countLessons(JAVA_MODULES);
const C_LESSON_COUNT = countLessons(C_MODULES);
const CPP_LESSON_COUNT = countLessons(CPP_MODULES);

export const TRACKS: TrackItem[] = [
  {
    id: "python-mastery",
    title: "Python Mastery (Zero to Production)",
    subtitle:
      "Complete syllabus: Basics, Functions, Collections, OOP, Files/OS, SQL/MongoDB, NumPy/Pandas/ML & Flask/Django/FastAPI.",
    level: "Beginner",
    totalHours: "35 Hours",
    lessonsCount: PYTHON_LESSON_COUNT,
    accent: "indigo",
    featured: true,
    outcomes: [
      "Master Basics, Functions, Strings, Collections (Counter/deque/heapq) & OOP + Encapsulation/ABC.",
      "Build real File/OS/pathlib pipelines, SQLite/MySQL/SQLAlchemy/MongoDB integrations & Data Science workflows.",
      "Ship production Web APIs (Flask, Django, FastAPI), Type Hints, Asyncio & Unit Tests.",
    ],
    modules: PYTHON_MODULES,
  },
  {
    id: "javascript-modern",
    title: "JavaScript (ES6+ & Async)",
    subtitle:
      "Master `let`/`const`, closures, `.map`/`.filter`, destructuring, Promises & the Event Loop.",
    level: "Beginner",
    totalHours: "12 Hours",
    lessonsCount: JS_LESSON_COUNT,
    accent: "amber",
    featured: true,
    outcomes: [
      "Understand block scope, closures, and immutable object updates with spread.",
      "Master `.map()`, `.filter()`, and destructuring patterns used in React/Next.js.",
      "Trace Promises, microtasks, and `Promise.all` cleanly.",
    ],
    modules: JAVASCRIPT_MODULES,
  },
  {
    id: "java-mastery",
    title: "Java (OOP, Collections & Streams)",
    subtitle:
      "Learn JVM memory, `.equals()` vs `==`, Generics (`HashMap`/`ArrayList`), and Java Streams.",
    level: "Career",
    totalHours: "16 Hours",
    lessonsCount: JAVA_LESSON_COUNT,
    accent: "indigo",
    outcomes: [
      "Master Java primitives vs heap objects, encapsulation, and `record` classes.",
      "Write type-safe `List`/`Map` code with Generics and null-safe helpers.",
      "Build clean data pipelines using Java Streams and `try-with-resources`.",
    ],
    modules: JAVA_MODULES,
  },
  {
    id: "c-programming",
    title: "C Programming (Pointers & Memory)",
    subtitle:
      "Demystify pointers (`&`, `*`), stack vs heap, pointer arithmetic, `struct` & `malloc`/`free`.",
    level: "Beginner",
    totalHours: "10 Hours",
    lessonsCount: C_LESSON_COUNT,
    accent: "emerald",
    outcomes: [
      "Visualize memory addresses, dereferencing, and pass-by-pointer swaps.",
      "Understand how arrays decay to pointers and `*(arr + i)` arithmetic.",
      "Manage dynamic heap allocations safely with `malloc` and `free`.",
    ],
    modules: C_MODULES,
  },
  {
    id: "cpp-stl",
    title: "C++ (Modern C++ & STL)",
    subtitle:
      "Write fast, leak-free C++ with `const&` references, `std::vector`, `unordered_map` & `std::sort`.",
    level: "Placement",
    totalHours: "14 Hours",
    lessonsCount: CPP_LESSON_COUNT,
    accent: "indigo",
    outcomes: [
      "Eliminate unnecessary copies using `const T&` references and RAII containers.",
      "Master `std::vector`, `unordered_map`, and custom lambda comparators.",
      "Avoid common C++ pitfalls like unintended map insertions.",
    ],
    modules: CPP_MODULES,
  },
  {
    id: "dsa-visualized",
    title: "DSA Visualized (Interview Ready)",
    subtitle:
      "Master Sliding Window, Two Pointers, Trees, Graphs & DP with animated step traces.",
    level: "Placement",
    totalHours: "32 Hours",
    lessonsCount: 3,
    accent: "emerald",
    featured: true,
    outcomes: [
      "Eliminate redundant inner loops with Sliding Window & Two Pointers.",
      "Trace left/right window boundaries and invariants visually.",
      "Transition smoothly from pattern intuition to interview code.",
    ],
    modules: [
      {
        id: "dsa-patterns",
        title: "Module 1: Array Patterns (Two Pointers & Sliding Window)",
        description:
          "Turn O(n^2) brute force loops into O(n) visual pointer sweeps.",
        status: "in_progress",
        lessons: [
          {
            slug: "sliding-window-pattern",
            title: "Sliding Window Pattern Visualized",
            readTime: "7 min",
            difficulty: "Intermediate",
            type: "Visualizer",
            visualizer: "sliding-window",
            summary:
              "Maintain a dynamic `[left, right]` window over an array or string without recomputing overlapping elements.",
            keyTakeaways: [
              "Expand `right` to include new elements.",
              "Shrink `left` whenever the window constraint is violated.",
              "Each element enters and leaves the window at most once → O(n).",
            ],
            explain: {
              en: {
                definition:
                  "Sliding Window is an algorithmic technique that maintains a moving `[left, right]` subarray/substring window incrementally in O(1) per step instead of recomputing from scratch.",
                whyCreated:
                  "Brute-force subarray loops re-sum overlapping elements at every index (O(n*k) or O(n²)); sliding window reuses overlapping state to drop runtime to O(n).",
                summary:
                  "Stop recalculating the whole subarray from scratch every step—just add the new element entering on the right and subtract the one leaving on the left.",
                humanGuide: [
                  "Suppose you're sitting on a train looking through a window that frames 3 houses at a time. When the train moves forward by 1 house, do the middle 2 houses disappear? No! Only 1 old house leaves on the left, and 1 new house enters on the right.",
                  "Brute force forgets this and re-adds all `k` elements at every position, taking O(n * k) time. With Sliding Window, you reuse your previous `window_sum`: simply do `window_sum + nums[r] - nums[r - k]`.",
                  "That tiny reuse turns a slow nested loop into a clean single pass O(n) solution—and it works for both fixed-size windows and variable-size windows!",
                ],
                lineByLine: [
                  { code: "window_sum = sum(nums[:k]); best = window_sum", meaning: "Computes the initial first window `[0..k-1]` once in O(k)." },
                  { code: "for r in range(k, len(nums)):", meaning: "Advances right boundary `r` one index at a time across the remaining array." },
                  { code: "window_sum += nums[r] - nums[r - k]", meaning: "Adds entering right element and subtracts leaving left element in O(1)." },
                  { code: "best = max(best, window_sum)", meaning: "Updates the maximum window sum seen so far." },
                ],
                productionUseCase: {
                  title: "Sliding-Window Rate Limiters & Real-Time Moving Averages",
                  scenario:
                    "API gateways (Stripe, Cloudflare) limit requests per minute using a sliding time window, and observability tools (Prometheus/Datadog) compute 5-minute moving latency averages without re-scanning old samples.",
                  snippet: `while req_times and req_times[0] < now - 60:\n    req_times.popleft()  # drop expired requests leaving the 60s window`,
                },
                commonMistakes: [
                  {
                    wrong: "best = max(best, sum(nums[l : r + 1]))  # calling sum() inside the loop!",
                    right: "window_sum += nums[r] - nums[r - k]  # O(1) incremental update",
                    why: "Calling `sum(nums[l : r + 1])` inside the loop slices & loops again, dropping speed back to O(n * k).",
                  },
                ],
                miniTask:
                  "Try changing `k = 3` to `k = 2` (or `nums = [4, -1, 2, 10, -3, 8]`) and observe how `Max sum` updates.",
                keyTakeaways: [
                  "Reuse the overlapping middle elements instead of re-looping.",
                  "Slide right: `+ incoming` element, `- outgoing` element = O(1) update.",
                  "Both pointers only move forward, keeping total time complexity O(n).",
                ],
              },
              hinglish: {
                definition:
                  "Sliding Window ek O(n) pattern hai jo subarray par `[left, right]` window ko aage khiska kar purane result ko reuse karta hai—har baar naya loop nahi chalata.",
                whyCreated:
                  "Brute-force mein har index par dobara `k` elements ginn-ne se O(n²) lagta tha—rate limiters aur subarray problems ko fast O(n) banane ke liye yeh pattern bana.",
                summary:
                  "Har step par poora sum dobara ginne ki bewakoofi mat karo—bas purane sum mein aage wala naya element jodo aur peeche chhootne wala element ghata do!",
                humanGuide: [
                  "Socho aap train ki khidki se bahar dekh rahe ho aur khidki mein ek saath 3 ped (trees) dikhte hain. Jab train 1 ped aage badhti hai, to kya aap teenon ped naye sire se ginte ho? Nahi na! Beech ke 2 ped to wahin hain—bas peeche wala 1 ped khidki se bahar gaya aur aage wala 1 naya ped andar aaya.",
                  "Brute-force loop yahi galti karta hai aur har index par dubara `k` numbers add karta hai. Sliding Window mein hum purana `window_sum` bachakar rakhte hain aur bas `window_sum + nums[r] - nums[r - k]` kar dete hain.",
                  "Bas itne se trick se aapka O(n²) / O(n*k) code seedha O(n) single pass mein aa jata hai—aur interviews mein sabse zyada yahi pattern pucha jata hai!",
                ],
                lineByLine: [
                  { code: "window_sum = sum(nums[:k]); best = window_sum", meaning: "Shuru ki `[0..k-1]` window ka sum ek baar nikal liya." },
                  { code: "for r in range(k, len(nums)):", meaning: "Right pointer `r` ko aage khiskaya." },
                  { code: "window_sum += nums[r] - nums[r - k]", meaning: "Naya element joda aur peeche chhoota element O(1) mein ghataya." },
                  { code: "best = max(best, window_sum)", meaning: "Ab tak ka sabse bada sum save rakha." },
                ],
                productionUseCase: {
                  title: "API Rate Limiters & Live Metrics Moving Averages",
                  scenario:
                    "Cloudflare aur Stripe ke rate limiters pichhle 60 seconds ki sliding window count karte hain, aur monitoring graphs real-time moving averages isi O(1) window update se dikhate hain.",
                  snippet: `while req_times and req_times[0] < now - 60:\n    req_times.popleft()  # 60s window se bahar gaye requests hataye`,
                },
                commonMistakes: [
                  {
                    wrong: "Loop ke andar har step par `sum(nums[l : r + 1])` call karna!",
                    right: "`window_sum += nums[r] - nums[r - k]` se O(1) incremental update karo",
                    why: "Loop ke andar slicing + `sum()` chalane se time complexity wapas slow O(n * k) ho jati hai.",
                  },
                ],
                miniTask:
                  "`k = 2` aur `nums = [4, -1, 2, 10, -3, 8]` rakh kar Run karo aur dekho `Max sum` kitna aata hai.",
                keyTakeaways: [
                  "Beech ke common elements ko dobara calculate nahi karna hai.",
                  "Window khiskate waqt: `+ aage wala`, `- peeche wala` = O(1) kaam.",
                  "`left` aur `right` dono sirf aage badhte hain, isliye total time O(n) rehta hai.",
                ],
              },
            },
            codeExample: `nums = [2, 1, 5, 1, 3, 2]\nk = 3\nwindow_sum = sum(nums[:k])\nbest = window_sum\nfor r in range(k, len(nums)):\n    window_sum += nums[r] - nums[r - k]\n    best = max(best, window_sum)\nprint("Max sum:", best)`,
            quiz: {
              prompt: "Quick Check: Time complexity of fixed-window slide",
              code: `for r in range(k, len(nums)):\n    window_sum += nums[r] - nums[r - k]\n    best = max(best, window_sum)`,
              options: [
                { id: "a", label: "O(1)" },
                { id: "b", label: "O(n)" },
                { id: "c", label: "O(n * k)" },
                { id: "d", label: "O(n^2)" },
              ],
              correctId: "b",
              explanationCorrect:
                "Adding nums[r] and subtracting nums[r - k] is O(1) work per step, giving O(n) overall regardless of k.",
              explanationWrong:
                "Because we reuse the previous window_sum in O(1) instead of re-summing k elements, the loop runs in O(n) time.",
              explanationCorrectHinglish:
                "Ekdam sahi! Har step par sirf ek addition aur ek subtraction (O(1)) ho raha hai, isliye poora loop O(n) mein khatam hota hai.",
              explanationWrongHinglish:
                "Gaur se dekho: hum `k` elements ka sum dobara nahi kar rahe, bas pichhle `window_sum` ko O(1) mein update kar rahe hain—to time O(n) hoga!",
            },
          },
          {
            slug: "dsa-two-pointers-binary-search",
            title: "Two Pointers & Binary Search on Sorted Data",
            readTime: "8 min",
            difficulty: "Intermediate",
            type: "Interactive",
            summary:
              "Shrink search space from both ends with Two Pointers (`O(n)`) or cut it in half every step with Binary Search (`O(log n)`).",
            keyTakeaways: [
              "Two Pointers replaces nested O(n²) loops on sorted arrays.",
              "Binary Search eliminates half the array every iteration: O(log n).",
              "Always compute `mid = lo + (hi - lo) // 2` and verify boundary updates (`lo = mid + 1`, `hi = mid - 1`).",
            ],
            explain: {
              en: {
                definition:
                  "Two Pointers uses two converging/sliding indices on sorted/ordered data (`O(n)`), while Binary Search repeatedly halves `[lo, hi]` to locate targets in `O(log n)`.",
                whyCreated:
                  "Linearly scanning sorted billion-row arrays or running nested pairs takes too long; exploiting sorted order discards half the candidates every check or avoids brute pairs.",
                summary:
                  "Sorted order lets you make smart directional decisions without scanning every element.",
                humanGuide: [
                  "Imagine looking up word #740 in a 1000-page dictionary. You never start at page 1! You open the middle (page 500), see 740 is larger, and immediately throw away pages 1–500. That single comparison cuts your work by 50%.",
                  "Two Pointers works similarly on sorted arrays: start `l = 0` (smallest) and `r = n - 1` (largest). If `nums[l] + nums[r] > target`, you know for sure that `nums[r]` is too big to pair with anything larger, so move `r -= 1`.",
                  "In production databases and logs, Binary Search finds timestamps across billions of rows in ~30 comparisons instead of 1 billion!",
                ],
                lineByLine: [
                  { code: "lo, hi = 0, len(nums) - 1", meaning: "Define inclusive search boundaries `[lo, hi]`." },
                  { code: "mid = lo + (hi - lo) // 2", meaning: "Pick the exact middle index safely without overflow." },
                  { code: "if nums[mid] < target: lo = mid + 1", meaning: "Discard the entire left half including `mid`." },
                ],
                productionUseCase: {
                  title: "Log Timestamp Lookup & Git Bisect",
                  scenario:
                    "When searching terabytes of time-ordered application logs or running `git bisect` across 10,000 commits to find which commit broke production, binary search pinpoints the exact culprit in just 14 steps.",
                  snippet: `idx = bisect.bisect_left(sorted_timestamps, target_ts)`,
                },
                commonMistakes: [
                  {
                    wrong: "while lo < hi: ... hi = mid - 1",
                    right: "while lo <= hi: ... lo = mid + 1; hi = mid - 1",
                    why: "Mismatching `<` vs `<=` with `hi = mid - 1` skips the last remaining element or causes infinite loops.",
                  },
                ],
                miniTask:
                  "Change `target = 23` to `target = 10` in the editor and observe how Binary Search returns `-1` in only 3 iterations.",
                keyTakeaways: [
                  "Binary Search runs in O(log n) time and O(1) space iteratively.",
                  "Sorted property is mandatory before applying Two Pointers or Binary Search.",
                  "Always check both `lo <= hi` termination and off-by-one boundary updates.",
                ],
              },
              hinglish: {
                definition:
                  "Two Pointers sorted array par dono ends se search shrink karta hai (`O(n)`), aur Binary Search har step par aadha array discard karke `O(log n)` mein target dhoondhta hai.",
                whyCreated:
                  "Sorted billion-row database/logs ko 1-by-1 scan karna bahut slow tha—sorted order ka fayda utha kar 30 steps mein exact match nikalne ke liye yeh patterns bane.",
                summary:
                  "Agar data sorted hai, to har element check karne ki zaroorat nahi—har step par aadha array seedha discard kiya ja sakta hai!",
                humanGuide: [
                  "Socho aapke paas 1000 page ki dictionary hai aur aapko page 740 par ek shabd dhoondhna hai. Kya aap page 1 se palatna shuru karte ho? Nahi! Aap seedha beech (page 500) kholte ho, dekhte ho 740 aage hai, aur pages 1–500 ko turant chhod dete ho.",
                  "Two Pointers bhi sorted array par aisa hi dimaag lagata hai: ek pointer shuru (`l=0`) aur ek aakhir (`r=n-1`) par rakho. Agar sum `target` se zyada hai to `r -= 1` karo, aur kam hai to `l += 1`.",
                  "Real production mein jab backend ke 1 Arab (1 billion) log lines mein se ek timestamp dhoondhna hota hai, Binary Search sirf ~30 comparisons mein exact line nikal deta hai!",
                ],
                lineByLine: [
                  { code: "lo, hi = 0, len(nums) - 1", meaning: "Search range `[lo, hi]` dono end se inclusive set ki." },
                  { code: "mid = lo + (hi - lo) // 2", meaning: "Beech ka index safely nikala." },
                  { code: "if nums[mid] < target: lo = mid + 1", meaning: "Agar middle chhota hai to poora left half ek saath ignore kiya." },
                ],
                productionUseCase: {
                  title: "Production Logs & `git bisect` Debugging",
                  scenario:
                    "Jab 10,000 git commits mein se dhoondhna ho ki production bug kis commit se aaya (`git bisect`), ya database B-Tree index mein user ID search karna ho, wahan Binary Search hi engine hota hai.",
                  snippet: `idx = bisect.bisect_left(sorted_timestamps, target_ts)`,
                },
                commonMistakes: [
                  {
                    wrong: "while lo < hi: ... hi = mid - 1",
                    right: "while lo <= hi: ... lo = mid + 1; hi = mid - 1",
                    why: "Loop condition aur `mid` update match na karne par akhiri element skip ho jata hai ya infinite loop lagta hai.",
                  },
                ],
                miniTask:
                  "`target = 23` ko `target = 10` karke Run karo aur dekho kitni steps mein `-1` aata hai.",
                keyTakeaways: [
                  "Binary Search O(log n) time aur O(1) space leta hai.",
                  "Two Pointers aur Binary Search tabhi lagte hain jab order predictable (sorted) ho.",
                  "Boundary conditions (`lo <= hi`, `mid + 1`, `mid - 1`) hamesha dhyan se likho.",
                ],
              },
            },
            codeExample: `def binary_search(nums, target):\n    lo, hi = 0, len(nums) - 1\n    steps = 0\n    while lo <= hi:\n        steps += 1\n        mid = lo + (hi - lo) // 2\n        if nums[mid] == target:\n            return mid, steps\n        elif nums[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1, steps\n\nnums = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]\nprint("Found idx, steps:", binary_search(nums, 23))`,
            quiz: {
              prompt: "Maximum comparisons for Binary Search on 1,024 sorted items?",
              code: `n = 1024  # sorted array`,
              options: [
                { id: "a", label: "1024" },
                { id: "b", label: "512" },
                { id: "c", label: "~10" },
                { id: "d", label: "100" },
              ],
              correctId: "c",
              explanationCorrect:
                "log2(1024) = 10, so dividing in half takes at most 10–11 checks!",
              explanationWrong:
                "Every step halves the remaining items: 1024 -> 512 -> ... -> 1 takes log2(1024) = 10 steps.",
              explanationCorrectHinglish:
                "Bilkul sahi! 2^10 = 1024 hota hai, isliye har step aadha karne par sirf ~10 comparisons lagte hain!",
              explanationWrongHinglish:
                "Har check par data aadha ho jata hai: log2(1024) = 10 steps hi lagenge!",
            },
          },
          {
            slug: "dsa-trees-bfs-dfs",
            title: "Trees & Graphs: BFS (Queue) vs DFS (Stack)",
            readTime: "9 min",
            difficulty: "Intermediate",
            type: "Interactive",
            summary:
              "Traverse hierarchical trees and dependency graphs level-by-level with BFS (`deque`) or deep-first with DFS (recursion/stack).",
            keyTakeaways: [
              "BFS uses a Queue (`collections.deque`) and finds shortest paths in unweighted graphs.",
              "DFS uses Recursion or an explicit Stack to explore one full branch before backtracking.",
              "Always track a `visited` set on graphs to avoid infinite cycles.",
            ],
            explain: {
              en: {
                definition:
                  "BFS explores graphs level-by-level using a FIFO Queue (`deque`), whereas DFS dives deep down one branch at a time using recursion or an explicit LIFO Stack.",
                whyCreated:
                  "Flat array loops cannot navigate connected networks, file trees, or package dependencies; BFS guarantees shortest hops while DFS detects cycles and full paths cleanly.",
                summary:
                  "Every folder tree, org chart, social network, and package installer is a Tree or Graph traversed using BFS or DFS.",
                humanGuide: [
                  "Think of BFS like ripples when you drop a stone in water: first you visit all nodes 1 step away, then 2 steps away, then 3 steps away. That is why BFS guarantees the shortest path in unweighted graphs!",
                  "Think of DFS like exploring a maze: pick one hallway and walk all the way until a dead end, then backtrack one turn and try the next doorway.",
                  "On Trees there are no cycles, so you don't need `visited`. On general Graphs (like microservices or social follows), forgetting `visited.add(node)` causes infinite recursion.",
                ],
                lineByLine: [
                  { code: "q = deque([start]); visited = {start}", meaning: "Seed BFS queue and mark start visited immediately so it is never queued twice." },
                  { code: "node = q.popleft()", meaning: "Always process the oldest queued neighbor (FIFO) to stay level-by-level." },
                  { code: "for nxt in graph[node]:", meaning: "Push unvisited neighbors to the back of the queue." },
                ],
                productionUseCase: {
                  title: "Dependency Resolution & Social Network Connections",
                  scenario:
                    "Package managers (`npm`, `pip`), LinkedIn '2nd-degree connections', and React's Virtual DOM reconciliation tree all run BFS/DFS graph traversals under the hood.",
                  snippet: `while q:\n    user = q.popleft()\n    for friend in adj[user]: ...`,
                },
                commonMistakes: [
                  {
                    wrong: "Using list.pop(0) for BFS queue",
                    right: "Use collections.deque().popleft()",
                    why: "`list.pop(0)` shifts every remaining item in O(n), turning an O(V+E) BFS into O(V²).",
                  },
                ],
                miniTask:
                  "Add node `'F'` connected to `'C'` in the adjacency list and check the BFS level order.",
                keyTakeaways: [
                  "BFS = Queue (`deque`) = shortest path / level-order.",
                  "DFS = Stack / Recursion = cycle checks, backtracking, topological sort.",
                  "Time complexity for both on adjacency lists is O(V + E).",
                ],
              },
              hinglish: {
                definition:
                  "BFS FIFO Queue (`deque`) se graph ko level-by-level explore karta hai (shortest hop), jabki DFS Stack/Recursion se ek branch ki poori gehrai tak jata hai.",
                whyCreated:
                  "Social networks, Google Maps aur dependency trees ko simple `for` loop se nahi ghuma sakte—shortest path (BFS) aur cycle/tree paths (DFS) ke liye yeh algorithms bane.",
                summary:
                  "File folders, LinkedIn connections, aur `npm`/`pip` dependency graphs sab Trees aur Graphs hain—jinhe BFS ya DFS se traverse kiya jata hai.",
                humanGuide: [
                  "BFS bilkul paani mein patthar phenkne jaisa hai—pehle 1 kadam door ke saare dost, phir 2 kadam door ke, phir 3 kadam. Isi wajah se unweighted graph mein BFS hamesha shortest path deta hai!",
                  "DFS ek bhool-bhulaiya (maze) explore karne jaisa hai: ek rasta pakdo aur dead-end tak poora andar jao, phir ek mod peeche aakar agla rasta check karo.",
                  "Trees mein loop nahi hota, par Graphs mein cycle ho sakti hai—isliye `visited` set mein node ko queue karte waqt hi add karna zaroori hai!",
                ],
                lineByLine: [
                  { code: "q = deque([start]); visited = {start}", meaning: "Start node ko queue aur `visited` mein daala taaki repeat na ho." },
                  { code: "node = q.popleft()", meaning: "FIFO order mein sabse purana node nikala (level-by-level)." },
                  { code: "for nxt in graph[node]:", meaning: "Jo neighbors abhi visit nahi hue unhe queue ke end mein dala." },
                ],
                productionUseCase: {
                  title: "LinkedIn Degree Search & Package Dependency Trees",
                  scenario:
                    "LinkedIn ka '2nd degree connection' nikalna, Google Maps ka shortest hop, ya `npm install` ka package tree resolve karna—yeh sab BFS/DFS ke real production uses hain.",
                  snippet: `while q:\n    user = q.popleft()\n    for friend in adj[user]: ...`,
                },
                commonMistakes: [
                  {
                    wrong: "Python list mein queue ke liye `pop(0)` use karna",
                    right: "`collections.deque()` ka `popleft()` use karo",
                    why: "`list.pop(0)` O(n) shift karta hai, jabki `deque.popleft()` fast O(1) hota hai.",
                  },
                ],
                miniTask:
                  "Graph dict mein `'C'` ke saath `'F'` connect karke Run karo aur BFS order dekho.",
                keyTakeaways: [
                  "BFS = Queue (`deque`) = shortest path aur level-order traversal.",
                  "DFS = Stack / Recursion = deep path search aur backtracking.",
                  "Dono ki time complexity adjacency list par O(V + E) hoti hai.",
                ],
              },
            },
            codeExample: `from collections import deque\n\ngraph = {\n    "A": ["B", "C"],\n    "B": ["D", "E"],\n    "C": ["F"],\n    "D": [], "E": [], "F": [],\n}\n\ndef bfs(start):\n    q = deque([start])\n    visited = {start}\n    order = []\n    while q:\n        node = q.popleft()\n        order.append(node)\n        for nxt in graph[node]:\n            if nxt not in visited:\n                visited.add(nxt)\n                q.append(nxt)\n    return order\n\nprint("BFS Order:", bfs("A"))`,
            quiz: {
              prompt: "Which traversal guarantees the shortest path (minimum hops) in an unweighted graph?",
              code: `start -> target  # unweighted edges`,
              options: [
                { id: "a", label: "Depth-First Search (DFS)" },
                { id: "b", label: "Breadth-First Search (BFS)" },
                { id: "c", label: "Post-order Traversal" },
                { id: "d", label: "Random Walk" },
              ],
              correctId: "b",
              explanationCorrect:
                "BFS explores nodes strictly in increasing distance order (1 hop, 2 hops, ...), so the first time it hits target is guaranteed shortest.",
              explanationWrong:
                "DFS may dive down a very long winding path first; BFS checks all shorter distances before moving deeper.",
              explanationCorrectHinglish:
                "Ekdam sahi! BFS pehle 1-step, phir 2-step neighbors check karta hai—isliye sabse pehle target milne wala rasta hi shortest hota hai!",
              explanationWrongHinglish:
                "DFS lambi gali mein ghoom sakta hai; unweighted graph mein shortest hop hamesha BFS hi deta hai!",
            },
          },
        ],
      },
    ],
  },
  {
    id: "sql-databases",
    title: "MySQL & Database Internals",
    subtitle:
      "Visualize INNER/LEFT/RIGHT Joins, `WHERE` vs `GROUP BY` vs `HAVING`, and B-Tree indexes.",
    level: "Career",
    totalHours: "10 Hours",
    lessonsCount: 1 + countLessons(EXTRA_MYSQL_LESSONS),
    accent: "amber",
    outcomes: [
      "Predict exact row counts for INNER, LEFT, and RIGHT joins.",
      "Understand SQL logical query execution order (FROM -> WHERE -> GROUP BY -> HAVING -> SELECT).",
      "See how B-Tree indexes speed up lookups vs full table scans.",
    ],
    modules: [
      {
        id: "sql-joins",
        title: "Module 1: Visual SQL Joins",
        description: "See exactly how rows pair up across tables.",
        status: "upcoming",
        lessons: [
          {
            slug: "sql-joins-visualized",
            title: "INNER vs LEFT vs RIGHT JOIN",
            readTime: "5 min",
            difficulty: "Beginner",
            type: "Interactive",
            codeLanguage: "sql",
            expectedOutput: `name   | order_id | amount\n-------+----------+-------\nAarav  | 101      | 499\nMeera  | NULL     | NULL`,
            visualizer: "sql-joins",
            summary:
              "Stop memorizing Venn diagrams—watch row-by-row matching with NULL fill-ins.",
            keyTakeaways: [
              "`INNER JOIN` keeps only matching key pairs.",
              "`LEFT JOIN` keeps every row from the left table.",
              "Unmatched right-side columns become `NULL`.",
            ],
            explain: {
              en: {
                definition:
                  "SQL `JOIN` combines rows across normalized tables via matching foreign/primary keys—keeping strict pairs (`INNER`) or preserving unmatched rows with `NULL` (`LEFT`/`RIGHT`).",
                whyCreated:
                  "Storing repeated customer info inside every order row causes massive duplication and inconsistent updates; relational tables split data cleanly and `JOIN` recombines them at query time.",
                summary:
                  "Forget confusing Venn diagrams—SQL Joins are just pairing each row in one table with matching IDs in another, and filling missing gaps with `NULL`.",
                humanGuide: [
                  "Think of two lists at a store: `users` (all registered customers) and `orders` (purchases made today). Some customers bought 2 items, some bought nothing, and maybe an order has an old guest ID that isn't in `users`.",
                  "`INNER JOIN` is strict: it only shows pairs that exist on BOTH sides—if Meera didn't buy anything today, Meera won't appear at all. `LEFT JOIN` says 'keep every customer from the left table (`users`), even if they ordered nothing—just put `NULL` in their order columns.'",
                  "`RIGHT JOIN` flips that promise to keep every row from the right table (`orders`). And remember: if one user has 2 matching orders, they appear twice in the result—one row per match!",
                ],
                lineByLine: [
                  { code: "CREATE TABLE users (...); CREATE TABLE orders (...);", meaning: "Creates two normalized tables in the live SQLite sandbox." },
                  { code: "FROM users u LEFT JOIN orders o", meaning: "Keeps every row from `users` even when `Meera` has zero orders." },
                  { code: "ON u.id = o.user_id", meaning: "Pairs rows where customer IDs match (`NULL` fills missing order columns)." },
                ],
                productionUseCase: {
                  title: "Finding Inactive Users & Joining User Profiles with Orders",
                  scenario:
                    "Marketing pipelines find users who signed up but never purchased (`FROM users u LEFT JOIN orders o ON o.user_id = u.id WHERE o.id IS NULL`), while order dashboards use `INNER JOIN` to show active paid invoices.",
                  snippet: `SELECT u.email\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nWHERE o.id IS NULL;  -- users with zero orders`,
                },
                commonMistakes: [
                  {
                    wrong: "LEFT JOIN orders o ON u.id = o.user_id WHERE o.status = 'paid'",
                    right: "LEFT JOIN orders o ON u.id = o.user_id AND o.status = 'paid'",
                    why: "Putting `o.status = 'paid'` inside `WHERE` drops all unmatched `NULL` rows, silently turning your `LEFT JOIN` into an `INNER JOIN`!",
                  },
                ],
                miniTask:
                  "Try switching the SQL Compiler snippet to `LEFT JOIN` with two tables (`users` and `orders`) and watch `NULL` appear for users without orders!",
                keyTakeaways: [
                  "`INNER JOIN`: only rows that have a match in both tables.",
                  "`LEFT JOIN`: all left-table rows kept; missing right matches show `NULL`.",
                  "1-to-many matches duplicate the row once per match (e.g., 2 orders = 2 rows).",
                ],
              },
              hinglish: {
                definition:
                  "SQL `JOIN` alag-alag tables ki rows ko common ID key par jorta hai—`INNER` sirf matching pairs dikhata hai, jabki `LEFT`/`RIGHT` bina match wali rows ko `NULL` ke saath rakhta hai.",
                whyCreated:
                  "Har order row mein user ka naam/address repeat karne se data duplicate aur corrupt hota tha—tables ko normalize karke alag rakhne aur query par jodne ke liye `JOIN` bana.",
                summary:
                  "Venn diagrams ratne ki zaroorat nahi—SQL JOIN bas ek table ki har row ko doosri table ki matching ID se jodne ka tarika hai, aur jahan match na mile wahan `NULL` bhar diya jata hai.",
                humanGuide: [
                  "Maan lo aapke paas ek shop ke 2 registers hain: `users` (saare customers) aur `orders` (aaj ke bills). Ho sakta hai Aarav ne 2 cheezein kharidi hon, aur Meera ne kuch bhi nahi kharida.",
                  "`INNER JOIN` matlab 'sirf unhi ko dikhao jinka dono taraf record ho'—yani jisne order nahi kiya woh gayab! `LEFT JOIN` matlab 'left wali table (`users`) ka koi banda chhootna nahi chahiye'—Meera ne order nahi kiya to bhi uska naam aayega, bas order ke aage `NULL` likh denge.",
                  "`RIGHT JOIN` bilkul iska ulta hai (right table ke saare records rakhta hai). Aur ek zaroori baat: agar ek customer ke 2 orders hain, to result mein uski 2 rows banengi—har match ke liye ek row!",
                ],
                lineByLine: [
                  { code: "CREATE TABLE users (...); CREATE TABLE orders (...);", meaning: "Live sandbox mein 2 relational tables banata hai." },
                  { code: "FROM users u LEFT JOIN orders o", meaning: "`users` ki har row rakhta hai chahe `Meera` ka koi order na ho." },
                  { code: "ON u.id = o.user_id", meaning: "Matching IDs pair karta hai (`Meera` ke order columns mein `NULL` aata hai)." },
                ],
                productionUseCase: {
                  title: "Zero-Order Users Dhoondhna & Invoice Dashboards",
                  scenario:
                    "Growth teams un users ko email bhejne ke liye jinhone signup kiya par kabhi kharida nahi, `LEFT JOIN orders ... WHERE orders.id IS NULL` chalati hain!",
                  snippet: `SELECT u.email\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nWHERE o.id IS NULL;  -- users with zero orders`,
                },
                commonMistakes: [
                  {
                    wrong: "LEFT JOIN orders o ON u.id = o.user_id WHERE o.status = 'paid'",
                    right: "LEFT JOIN orders o ON u.id = o.user_id AND o.status = 'paid'",
                    why: "`LEFT JOIN` mein right table ki condition `WHERE` mein lagane se `NULL` rows ud jati hain aur woh chup-chaap `INNER JOIN` ban jata hai!",
                  },
                ],
                miniTask:
                  "SQL Compiler mein `LEFT JOIN` chala kar dekho kaise bina order wale user par `NULL` aata hai!",
                keyTakeaways: [
                  "`INNER JOIN`: sirf wahi rows jo dono tables mein match karein.",
                  "`LEFT JOIN`: left table ki har row pakki aayegi; match na ho to right side `NULL`.",
                  "Ek user ke 2 matching orders ho to result mein 2 rows aati hain.",
                ],
              },
            },
            codeExample: `CREATE TABLE users (id INT PRIMARY KEY, name TEXT);\nCREATE TABLE orders (order_id INT PRIMARY KEY, user_id INT, amount INT);\nINSERT INTO users VALUES (1, 'Aarav'), (2, 'Meera');\nINSERT INTO orders VALUES (101, 1, 499);\n\nSELECT u.name, COALESCE(CAST(o.order_id AS TEXT), 'NULL') AS order_id, COALESCE(CAST(o.amount AS TEXT), 'NULL') AS amount\nFROM users u\nLEFT JOIN orders o ON u.id = o.user_id;`,
            quiz: {
              prompt: "Quick Check: Row count in LEFT JOIN",
              code: `-- users has 4 rows, orders has 2 rows (both matching user_id=1)
SELECT * FROM users
LEFT JOIN orders ON users.id = orders.user_id;`,
              options: [
                { id: "a", label: "2 rows" },
                { id: "b", label: "4 rows" },
                { id: "c", label: "5 rows" },
                { id: "d", label: "8 rows" },
              ],
              correctId: "c",
              explanationCorrect:
                "user_id=1 matches 2 orders (2 rows), and the other 3 users appear once each with NULL order columns: 2 + 3 = 5 rows!",
              explanationWrong:
                "Careful! One user has 2 matching orders (producing 2 rows), plus the 3 unmatched users are kept with NULLs -> 5 rows total.",
              explanationCorrectHinglish:
                "Sahi hisab lagaya! `user_id=1` ke 2 orders (2 rows) + baaki 3 users `NULL` ke saath (3 rows) = total 5 rows!",
              explanationWrongHinglish:
                "Chhota sa catch hai: `user_id=1` 2 orders se match hokar 2 rows banayega, aur baaki 3 users `NULL` ke saath aayenge → 2 + 3 = 5 rows!",
            },
          },
        ],
      },
      ...EXTRA_MYSQL_LESSONS,
    ],
  },
  {
    id: "system-design",
    title: "System Design & Architecture",
    subtitle:
      "Interactive Load Balancers, Caching, Sharding, and Rate Limiters.",
    level: "Career",
    totalHours: "18 Hours",
    lessonsCount: 20,
    accent: "indigo",
    comingSoon: true,
    outcomes: [
      "Visualize Round-Robin vs Consistent Hashing load distribution.",
      "Compare Write-Through vs Write-Back cache strategies.",
      "Design Token Bucket and Sliding Window rate limiters.",
    ],
    modules: [],
  },
];

export const PRACTICE_PROBLEMS: PracticeProblem[] = [
  {
    id: 1,
    title: "Two Sum",
    difficulty: "Easy",
    pattern: "Hash Map",
    companies: ["Google", "Amazon", "Meta"],
    acceptance: "54%",
    description:
      "Given an integer list `nums` and an integer `target`, return indices `[i, j]` of two numbers that add up to `target`.",
    visualTip:
      "Store `target - num` in a hash map so each lookup checks complement in O(1).",
    starterCode: `def two_sum(nums, target):\n    seen = {}\n    for i, x in enumerate(nums):\n        if target - x in seen:\n            return [seen[target - x], i]\n        seen[x] = i\n\nprint(two_sum([2, 7, 11, 15], 9))`,
    testCases: [
      {
        label: "two_sum([2, 7, 11, 15], 9)",
        call: "two_sum([2, 7, 11, 15], 9)",
        expected: "[0, 1]",
      },
      {
        label: "two_sum([3, 2, 4], 6)",
        call: "two_sum([3, 2, 4], 6)",
        expected: "[1, 2]",
      },
      {
        label: "two_sum([3, 3], 6)",
        call: "two_sum([3, 3], 6)",
        expected: "[0, 1]",
      },
    ],
  },
  {
    id: 14,
    title: "Longest Substring Without Repeating Characters",
    difficulty: "Medium",
    pattern: "Sliding Window",
    companies: ["Google", "Microsoft", "Uber"],
    acceptance: "36%",
    description:
      "Given a string `s`, return the length of the longest substring without repeating characters.",
    visualTip:
      "Move the `left` pointer directly past the previous duplicate index stored in your map.",
    starterCode: `def length_of_longest_substring(s: str) -> int:\n    last_seen = {}\n    left = best = 0\n    for right, ch in enumerate(s):\n        if ch in last_seen and last_seen[ch] >= left:\n            left = last_seen[ch] + 1\n        last_seen[ch] = right\n        best = max(best, right - left + 1)\n    return best\n\nprint(length_of_longest_substring("abcabcbb"))`,
    testCases: [
      {
        label: 'length_of_longest_substring("abcabcbb")',
        call: 'length_of_longest_substring("abcabcbb")',
        expected: "3",
      },
      {
        label: 'length_of_longest_substring("bbbbb")',
        call: 'length_of_longest_substring("bbbbb")',
        expected: "1",
      },
      {
        label: 'length_of_longest_substring("pwwkew")',
        call: 'length_of_longest_substring("pwwkew")',
        expected: "3",
      },
    ],
  },
  {
    id: 53,
    title: "Maximum Subarray (Kadane's Algorithm)",
    difficulty: "Medium",
    pattern: "Dynamic Programming",
    companies: ["Amazon", "Apple", "LinkedIn"],
    acceptance: "51%",
    description:
      "Given an integer array `nums`, find the contiguous subarray with the largest sum and return its sum.",
    visualTip:
      "At each index, decide visually: extend current running sum OR start fresh from `nums[i]`.",
    starterCode: `def max_subarray(nums):\n    curr = best = nums[0]\n    for x in nums[1:]:\n        curr = max(x, curr + x)\n        best = max(best, curr)\n    return best\n\nprint(max_subarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]))`,
    testCases: [
      {
        label: "max_subarray([-2, 1, -3, 4, -1, 2, 1, -5, 4])",
        call: "max_subarray([-2, 1, -3, 4, -1, 2, 1, -5, 4])",
        expected: "6",
      },
      {
        label: "max_subarray([1])",
        call: "max_subarray([1])",
        expected: "1",
      },
      {
        label: "max_subarray([5, 4, -1, 7, 8])",
        call: "max_subarray([5, 4, -1, 7, 8])",
        expected: "23",
      },
    ],
  },
];

export function findLessonBySlug(slug: string): {
  track: TrackItem;
  module: ModuleItem;
  lesson: LessonItem;
} | null {
  for (const track of TRACKS) {
    for (const mod of track.modules) {
      const lesson = mod.lessons.find((l) => l.slug === slug);
      if (lesson) {
        return { track, module: mod, lesson };
      }
    }
  }
  return null;
}

export function getAllSearchItems() {
  const items: Array<{
    title: string;
    category: "Track" | "Lesson" | "Problem" | "Tool";
    href: string;
    subtitle: string;
  }> = [];

  for (const t of TRACKS) {
    items.push({
      title: t.title,
      category: "Track",
      href: `/tracks?track=${t.id}`,
      subtitle: `${t.level} • ${t.lessonsCount} lessons`,
    });
    for (const m of t.modules) {
      for (const l of m.lessons) {
        items.push({
          title: l.title,
          category: "Lesson",
          href: `/learn/${l.slug}`,
          subtitle: `${t.title} • ${l.readTime}`,
        });
      }
    }
  }

  for (const p of PRACTICE_PROBLEMS) {
    items.push({
      title: `${p.id}. ${p.title}`,
      category: "Problem",
      href: `/practice?problem=${p.id}`,
      subtitle: `${p.difficulty} • ${p.pattern}`,
    });
  }

  items.push({
    title: "Algorithm Step Visualizer (Sorting & Binary Search)",
    category: "Tool",
    href: "/tools",
    subtitle: "Interactive array bars & step-by-step code trace",
  });

  return items;
}
