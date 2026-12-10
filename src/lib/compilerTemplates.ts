export type CompilerLangId =
  | "python"
  | "javascript"
  | "typescript"
  | "html"
  | "java"
  | "c"
  | "cpp"
  | "sql"
  | "go"
  | "rust"
  | "php"
  | "ruby";

export interface CompilerSnippet {
  name: string;
  code: string;
  stdin?: string;
}

export interface CompilerLangSpec {
  id: CompilerLangId;
  label: string;
  monogram: string;
  badgeClass: string;
  monacoLang: string;
  fileName: string;
  runtimeLabel: string;
  executionMode: "browser" | "iframe" | "server";
  defaultStdin: string;
  template: string;
  snippets: CompilerSnippet[];
}

export const COMPILER_LANGUAGES: CompilerLangSpec[] = [
  {
    id: "python",
    label: "Python 3",
    monogram: "PY",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    monacoLang: "python",
    fileName: "main.py",
    runtimeLabel: "In-Browser (Pyodide)",
    executionMode: "browser",
    defaultStdin: "",
    template: `nums = [38, 18, 54, 12, 72, 24]\nprint("Sorted:", sorted(nums))\nprint("Squares:", [x * x for x in nums])`,
    snippets: [
      {
        name: "Starter",
        code: `nums = [38, 18, 54, 12, 72, 24]\nprint("Sorted:", sorted(nums))\nprint("Squares:", [x * x for x in nums])`,
      },
      {
        name: "Two Sum (Hash Map)",
        code: `def two_sum(nums, target):\n    seen = {}\n    for i, x in enumerate(nums):\n        if target - x in seen:\n            return [seen[target - x], i]\n        seen[x] = i\n\nprint("Indices:", two_sum([2, 7, 11, 15], 9))`,
      },
      {
        name: "Input Demo (stdin)",
        stdin: "Aarav\n3\n",
        code: `name = input().strip()\ncount = int(input().strip())\nfor i in range(1, count + 1):\n    print(f"{i}. Hello {name}!")`,
      },
    ],
  },
  {
    id: "javascript",
    label: "JavaScript",
    monogram: "JS",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
    monacoLang: "javascript",
    fileName: "index.js",
    runtimeLabel: "In-Browser (ES6+)",
    executionMode: "browser",
    defaultStdin: "",
    template: `const nums = [38, 18, 54, 12, 72, 24];\nconst sorted = [...nums].sort((a, b) => a - b);\nconsole.log("Sorted:", sorted);\nconsole.log("Evens:", sorted.filter((n) => n % 2 === 0));`,
    snippets: [
      {
        name: "Starter",
        code: `const nums = [38, 18, 54, 12, 72, 24];\nconst sorted = [...nums].sort((a, b) => a - b);\nconsole.log("Sorted:", sorted);`,
      },
      {
        name: "Group By Pattern",
        code: `const users = [\n  { name: "Aarav", role: "dev" },\n  { name: "Meera", role: "qa" },\n  { name: "Kabir", role: "dev" },\n];\nconst grouped = users.reduce((acc, u) => {\n  (acc[u.role] ??= []).push(u.name);\n  return acc;\n}, {});\nconsole.log(grouped);`,
      },
    ],
  },
  {
    id: "typescript",
    label: "TypeScript",
    monogram: "TS",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200",
    monacoLang: "typescript",
    fileName: "main.ts",
    runtimeLabel: "Node 22 Strip-Types",
    executionMode: "server",
    defaultStdin: "",
    template: `interface User {\n  id: number;\n  name: string;\n  plan: "free" | "pro";\n}\n\nconst users: User[] = [\n  { id: 1, name: "Aarav", plan: "pro" },\n  { id: 2, name: "Meera", plan: "free" },\n];\n\nconsole.log("Pro users:", users.filter((u) => u.plan === "pro").map((u) => u.name));`,
    snippets: [
      {
        name: "Typed Filter",
        code: `interface User {\n  id: number;\n  name: string;\n  plan: "free" | "pro";\n}\n\nconst users: User[] = [\n  { id: 1, name: "Aarav", plan: "pro" },\n  { id: 2, name: "Meera", plan: "free" },\n];\n\nconsole.log(users.filter((u) => u.plan === "pro"));`,
      },
    ],
  },
  {
    id: "html",
    label: "HTML / CSS / JS",
    monogram: "WEB",
    badgeClass: "bg-pink-50 text-pink-700 border-pink-200",
    monacoLang: "html",
    fileName: "index.html",
    runtimeLabel: "Live Browser Preview",
    executionMode: "iframe",
    defaultStdin: "",
    template: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    body {\n      margin: 0;\n      min-height: 100vh;\n      display: grid;\n      place-items: center;\n      background: #0b0f19;\n      color: #f9fafb;\n      font-family: system-ui, sans-serif;\n    }\n    .card {\n      padding: 24px 32px;\n      border-radius: 16px;\n      background: #111827;\n      border: 1px solid #374151;\n      text-align: center;\n    }\n    button {\n      margin-top: 12px;\n      padding: 8px 16px;\n      border: 0;\n      border-radius: 8px;\n      background: #6366f1;\n      color: white;\n      cursor: pointer;\n    }\n  </style>\n</head>\n<body>\n  <div class="card">\n    <h2>Hello CodeVisual!</h2>\n    <p id="count">Clicks: 0</p>\n    <button onclick="inc()">Click me</button>\n  </div>\n  <script>\n    let n = 0;\n    function inc() {\n      document.getElementById("count").textContent = "Clicks: " + (++n);\n    }\n  </script>\n</body>\n</html>`,
    snippets: [
      {
        name: "Interactive Card",
        code: `<!DOCTYPE html>\n<html>\n<body style="background:#0b0f19;color:white;font-family:sans-serif;padding:24px">\n  <h2>Live HTML Preview</h2>\n  <button onclick="this.textContent='Clicked!'">Test Button</button>\n</body>\n</html>`,
      },
    ],
  },
  {
    id: "java",
    label: "Java",
    monogram: "JV",
    badgeClass: "bg-orange-50 text-orange-700 border-orange-200",
    monacoLang: "java",
    fileName: "Main.java",
    runtimeLabel: "OpenJDK / javac",
    executionMode: "server",
    defaultStdin: "",
    template: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> nums = new ArrayList<>(List.of(38, 18, 54, 12, 72));\n        Collections.sort(nums);\n        System.out.println("Sorted Java List: " + nums);\n    }\n}`,
    snippets: [
      {
        name: "Collections Sort",
        code: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> nums = new ArrayList<>(List.of(38, 18, 54, 12, 72));\n        Collections.sort(nums);\n        System.out.println("Sorted: " + nums);\n    }\n}`,
      },
      {
        name: "HashMap Lookup",
        code: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> scores = new HashMap<>();\n        scores.put("Aarav", 95);\n        scores.put("Meera", 98);\n        System.out.println("Meera: " + scores.getOrDefault("Meera", 0));\n    }\n}`,
      },
    ],
  },
  {
    id: "c",
    label: "C",
    monogram: "C",
    badgeClass: "bg-sky-50 text-sky-700 border-sky-200",
    monacoLang: "c",
    fileName: "main.c",
    runtimeLabel: "GCC / C",
    executionMode: "server",
    defaultStdin: "",
    template: `#include <stdio.h>\n\nint main() {\n    int arr[] = {10, 20, 30, 40};\n    int sum = 0;\n    for (int i = 0; i < 4; i++) sum += arr[i];\n    printf("C Sum = %d\\n", sum);\n    return 0;\n}`,
    snippets: [
      {
        name: "Array Sum",
        code: `#include <stdio.h>\n\nint main() {\n    int arr[] = {10, 20, 30, 40};\n    int sum = 0;\n    for (int i = 0; i < 4; i++) sum += arr[i];\n    printf("C Sum = %d\\n", sum);\n    return 0;\n}`,
      },
      {
        name: "Pointer Swap",
        code: `#include <stdio.h>\n\nvoid swap(int *a, int *b) {\n    int t = *a; *a = *b; *b = t;\n}\n\nint main() {\n    int x = 10, y = 20;\n    swap(&x, &y);\n    printf("x=%d, y=%d\\n", x, y);\n    return 0;\n}`,
      },
    ],
  },
  {
    id: "cpp",
    label: "C++",
    monogram: "C++",
    badgeClass: "bg-violet-50 text-violet-700 border-violet-200",
    monacoLang: "cpp",
    fileName: "main.cpp",
    runtimeLabel: "G++ 17 / STL",
    executionMode: "server",
    defaultStdin: "",
    template: `#include <algorithm>\n#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> v = {38, 18, 54, 12, 72};\n    sort(v.begin(), v.end());\n    cout << "C++ Sorted:";\n    for (int x : v) cout << " " << x;\n    cout << "\\n";\n    return 0;\n}`,
    snippets: [
      {
        name: "STL Vector Sort",
        code: `#include <algorithm>\n#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> v = {38, 18, 54, 12, 72};\n    sort(v.begin(), v.end());\n    for (int x : v) cout << x << " ";\n    cout << "\\n";\n    return 0;\n}`,
      },
      {
        name: "Unordered Map",
        code: `#include <iostream>\n#include <unordered_map>\nusing namespace std;\n\nint main() {\n    unordered_map<string, int> mp = {{"py", 1}, {"cpp", 2}};\n    cout << "cpp rank: " << mp["cpp"] << "\\n";\n    return 0;\n}`,
      },
    ],
  },
  {
    id: "sql",
    label: "SQL",
    monogram: "SQL",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    monacoLang: "sql",
    fileName: "query.sql",
    runtimeLabel: "SQLite 3",
    executionMode: "server",
    defaultStdin: "",
    template: `CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, score INT);\nINSERT INTO users (name, score) VALUES ('Aarav', 95), ('Meera', 98), ('Kabir', 84);\n\nSELECT name, score\nFROM users\nWHERE score >= 90\nORDER BY score DESC;`,
    snippets: [
      {
        name: "SELECT & ORDER BY",
        code: `CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, score INT);\nINSERT INTO users (name, score) VALUES ('Aarav', 95), ('Meera', 98), ('Kabir', 84);\nSELECT name, score FROM users WHERE score >= 90 ORDER BY score DESC;`,
      },
      {
        name: "LEFT JOIN Demo",
        code: `CREATE TABLE users (id INT, name TEXT);\nCREATE TABLE orders (id INT, user_id INT, amount INT);\nINSERT INTO users VALUES (1, 'Aarav'), (2, 'Meera');\nINSERT INTO orders VALUES (101, 1, 499);\nSELECT u.name, o.amount FROM users u LEFT JOIN orders o ON u.id = o.user_id;`,
      },
    ],
  },
  {
    id: "go",
    label: "Go",
    monogram: "GO",
    badgeClass: "bg-cyan-50 text-cyan-700 border-cyan-200",
    monacoLang: "go",
    fileName: "main.go",
    runtimeLabel: "Go Compiler",
    executionMode: "server",
    defaultStdin: "",
    template: `package main\n\nimport "fmt"\n\nfunc main() {\n    nums := []int{10, 20, 30, 40}\n    sum := 0\n    for _, n := range nums {\n        sum += n\n    }\n    fmt.Println("Go Sum:", sum)\n}`,
    snippets: [],
  },
  {
    id: "rust",
    label: "Rust",
    monogram: "RS",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
    monacoLang: "rust",
    fileName: "main.rs",
    runtimeLabel: "rustc",
    executionMode: "server",
    defaultStdin: "",
    template: `fn main() {\n    let nums = vec![10, 20, 30, 40];\n    let sum: i32 = nums.iter().sum();\n    println!("Rust Sum: {}", sum);\n}`,
    snippets: [],
  },
  {
    id: "php",
    label: "PHP",
    monogram: "PHP",
    badgeClass: "bg-purple-50 text-purple-700 border-purple-200",
    monacoLang: "php",
    fileName: "index.php",
    runtimeLabel: "PHP CLI",
    executionMode: "server",
    defaultStdin: "",
    template: `<?php\n$nums = [10, 20, 30, 40];\necho "PHP Sum: " . array_sum($nums) . "\\n";\n?>`,
    snippets: [],
  },
  {
    id: "ruby",
    label: "Ruby",
    monogram: "RB",
    badgeClass: "bg-rose-50 text-rose-700 border-rose-200",
    monacoLang: "ruby",
    fileName: "main.rb",
    runtimeLabel: "Ruby MRI",
    executionMode: "server",
    defaultStdin: "",
    template: `nums = [10, 20, 30, 40]\nputs "Ruby Sum: #{nums.sum}"`,
    snippets: [],
  },
];

export function getCompilerSpec(lang: string): CompilerLangSpec {
  return (
    COMPILER_LANGUAGES.find((l) => l.id === lang) ?? COMPILER_LANGUAGES[0]
  );
}
