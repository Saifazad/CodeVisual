import type { ModuleItem } from "@/data/types";

export const PYTHON_CORE_MODULES: ModuleItem[] = [
  {
    id: "py-basics",
    title: "Module 1: Python Basics, I/O, Operators & Control Flow",
    description:
      "Introduction, I/O, operators, keywords, memory labels, conditionals, loops & comprehensions.",
    status: "completed",
    lessons: [
      {
        slug: "python-intro-io-operators",
        title: "Introduction, I/O, Keywords & Operators",
        readTime: "5 min",
        difficulty: "Beginner",
        type: "Interactive",
        summary:
          "Start Python right: `print()`/`input()` formatting, arithmetic (`//` vs `/`), comparison chaining (`1 < x < 10`), and reserved keywords.",
        keyTakeaways: [
          "`/` gives float division (`7 / 2 == 3.5`), while `//` gives floor integer division (`7 // 2 == 3`).",
          "Python supports clean chained comparisons like `10 <= age <= 60`.",
          "Never name variables after reserved keywords (`class`, `def`, `return`, `import`, `pass`).",
        ],
        explain: {
          en: {
            definition:
              "Operators (`//`, `**`, `in`) are built-in symbols for arithmetic, powers, and membership tests, while I/O (`input()`, `print()`, f-strings) connects user data with formatted output.",
            whyCreated:
              "Without concise operators and readable f-strings, even basic math or greeting formatting would take verbose boilerplate like `str.format()` or `'Hi ' + str(x)` concatenations.",
            summary:
              "Python reads almost like English—knowing a few key operators (`//`, `**`, `in`) and `f-strings` gets you writing real scripts on day one.",
            humanGuide: [
              "Python is used everywhere—from Django/FastAPI backends and automation scripts to Data Science and AI (NumPy, PyTorch). Unlike C or Java, you don't need `main()` boilerplate or semicolons; one `print('Hello')` is a valid program.",
              "Watch out for two classic beginner surprises with operators: `/` ALWAYS returns a decimal float (`10 / 2 == 5.0`), whereas `//` gives integer floor division (`7 // 2 == 3`), and `**` is exponentiation (`2 ** 5 == 32`).",
              "For clean output, use f-strings (`f'Total: {price * qty}'`) instead of gluing strings with `+`.",
            ],
            lineByLine: [
              { code: `total = items * price`, meaning: "Multiplies integers cleanly without declaring `int` type manually." },
              { code: `f"Customer: {name} | Total: ₹{total}"`, meaning: "f-string interpolates variables directly inside `{...}`." },
              { code: `7 / 2 vs 7 // 2`, meaning: "`/` always returns float (`3.5`); `//` floors to integer (`3`)." },
              { code: `100 <= total <= 500`, meaning: "Chained comparison checks if `total` is between 100 and 500." },
            ],
            productionUseCase: {
              title: "E-Commerce Billing & Pagination Math",
              scenario: "In backend APIs, `//` and `%` compute exact pagination pages (`total_items // page_size`) and currency/discount math without floating-point errors when working with paise/cents.",
              snippet: `total_users = 95\npage_size = 10\npages = (total_users + page_size - 1) // page_size  # 10 pages`,
            },
            commonMistakes: [
              {
                wrong: `print("Total: " + 100)`,
                right: `print(f"Total: {100}")`,
                why: "Joining a string and an int with `+` raises `TypeError`; f-strings format any type cleanly.",
              },
              {
                wrong: `mid = (left + right) / 2`,
                right: `mid = (left + right) // 2`,
                why: "`/` returns a float (e.g. `3.0`), which breaks list indexing `arr[mid]` with `TypeError`!",
              },
            ],
            miniTask: "Change `items` to `5` and add a 10% discount (`total * 0.9`) printed inside the f-string.",
            keyTakeaways: [
              "Use `f'...{expr}...'` for readable string formatting.",
              "`/` = float division; `//` = floor division; `%` = remainder; `**` = power.",
              "Chained checks `0 <= score <= 100` work natively in Python.",
            ],
          },
          hinglish: {
            definition:
              "Operators (`//`, `**`, `in`) math, power aur membership check karne ke symbols hote hain, aur I/O (`input()`, `print()`, f-strings) user se data lene aur clean text dikhane ka tarika hai.",
            whyCreated:
              "Python banate waqt target tha ki code English jaisa readable ho—agar f-strings aur clean operators na hote to har print mein `+ str(x)` jodne ka jhanjhat rehta.",
            summary:
              "Python bilkul plain English jaisi padhi jati hai—bas `//`, `**`, `f-strings`, aur `input/output` samajh lo aur day-1 se real scripts likhna shuru kar do.",
            humanGuide: [
              "Python web backends (Django/FastAPI), automation, data science, aur AI har jagah use hoti hai. C ya Java ki tarah yahan `public static void main` nahi likhna padta—bas `print('Hello')` likho aur kaam shuru!",
              "Operators mein 2 chhoti baatein yaad rakho: `/` hamesha decimal float deta hai (`10 / 2 == 5.0`), jabki `//` integer division deta hai (`7 // 2 == 3`), aur `**` power nikalta hai (`2 ** 3 == 8`).",
              "Values print karne ke liye `+` se jodna band karo aur clean f-strings use karo: `f'Bill: {qty * price}'`.",
            ],
            lineByLine: [
              { code: `total = items * price`, meaning: "Bina `int` type likhe Python khud number multiply kar leta hai." },
              { code: `f"Customer: {name} | Total: ₹{total}"`, meaning: "f-string `{...}` ke andar kisi bhi variable ya math ko seedha string mein daal deta hai." },
              { code: `7 / 2 vs 7 // 2`, meaning: "`/` hamesha float (`3.5`) aur `//` integer floor (`3`) deta hai." },
              { code: `100 <= total <= 500`, meaning: "Ek hi line mein range check—do `and` likhne ki zaroorat nahi." },
            ],
            productionUseCase: {
              title: "API Pagination & Checkout Billing",
              scenario: "Real backend APIs mein `//` se total pages calculate hote hain (`(total + size - 1) // size`) aur binary search mein `mid` index nikaalne ke liye bhi `//` hi lagta hai.",
              snippet: `total_users = 95\npage_size = 10\npages = (total_users + page_size - 1) // page_size  # 10 pages`,
            },
            commonMistakes: [
              {
                wrong: `print("Total: " + 100)`,
                right: `print(f"Total: {100}")`,
                why: "String aur int ko `+` se jodne par `TypeError` aata hai; f-string kabhi fail nahi hoti.",
              },
              {
                wrong: `mid = (left + right) / 2`,
                right: `mid = (left + right) // 2`,
                why: "`/` float (`3.0`) deta hai jisse `arr[mid]` crash ho jata hai—index ke liye hamesha `//` lagao!",
              },
            ],
            miniTask: "Code mein `items = 5` karke 10% discount (`total * 0.9`) f-string mein print karke dekho.",
            keyTakeaways: [
              "`f'...'` strings output formatting ka sabse clean tarika hai.",
              "`/` float division aur `//` integer floor division deta hai.",
              "Python mein `10 <= x <= 20` seedha chain karke likh sakte ho.",
            ],
          },
        },
        codeExample: `name = "Aarav"\nitems = 3\nprice = 149\ntotal = items * price\n\nprint(f"Customer: {name} | Total: ₹{total}")\nprint("7 / 2 =", 7 / 2, "| 7 // 2 =", 7 // 2, "| 2**4 =", 2 ** 4)\nprint("In range 100..500?", 100 <= total <= 500)`,
        quiz: {
          prompt: "Quick Check: Integer vs Float division",
          code: `print(9 // 2, 9 / 2)`,
          options: [
            { id: "a", label: "4.5 4.5" },
            { id: "b", label: "4 4.5" },
            { id: "c", label: "4 4" },
            { id: "d", label: "5 4.5" },
          ],
          correctId: "b",
          explanationCorrect:
            "`//` performs floor integer division (`4`) and `/` always performs true float division (`4.5`).",
          explanationWrong:
            "Remember `//` drops the remainder (`4`) while `/` returns a float (`4.5`).",
          explanationCorrectHinglish:
            "Bilkul sahi! `9 // 2` floor integer `4` deta hai aur `9 / 2` float `4.5` deta hai.",
          explanationWrongHinglish:
            "`//` floor division (`4`) aur `/` exact float division (`4.5`) karta hai!",
        },
      },
      {
        slug: "python-variables-memory",
        title: "Variables Are Labels, Not Boxes",
        readTime: "4 min",
        difficulty: "Beginner",
        type: "Interactive",
        visualizer: "variables",
        summary:
          "Unlike C++, Python variables do not store values directly inside fixed boxes — they are references pointing to objects in memory.",
        keyTakeaways: [
          "Assignment (`x = 10`) binds a name label to an integer object.",
          "Reassigning `x = 20` moves the label to a new object; it does not overwrite `10`.",
          "Use `id(x)` to inspect the memory identity of any object.",
        ],
        explain: {
          en: {
            definition:
              "In Python, a variable is a dynamic name reference (label) bound to an object in heap memory—not a fixed typed memory slot.",
            whyCreated:
              "Python uses reference labels so any name can point to objects of any size dynamically without needing upfront type declarations or manual memory allocation.",
            summary:
              "Think of a Python variable as a name tag tied to an object—not a fixed container storing bytes inside it.",
            humanGuide: [
              "In C or Java primitives, you picture a variable as a box holding a number. Python works differently: `10` lives on its own in memory, and `x = 10` simply sticks a name tag `x` onto `10`.",
              "When you write `y = x`, Python does NOT copy `10`—it puts a second name tag `y` on the exact same `10`. Later when `x = 20` runs, `x` moves to a new `20` while `y` stays on `10`!",
            ],
            lineByLine: [
              { code: "x = 10", meaning: "Creates integer object `10` and binds label `x` to it." },
              { code: "y = x", meaning: "Binds label `y` to the exact same `10` object in memory (no copy)." },
              { code: 'print("Before:", id(x) == id(y))', meaning: "Both labels share the identical memory address, printing `True`." },
              { code: "x = 20", meaning: "Moves label `x` to a new object `20`; label `y` still points to `10`." },
            ],
            productionUseCase: {
              title: "Memory Sharing & Zero-Copy Config Objects",
              scenario:
                "In large ML pipelines or Django/FastAPI apps, passing huge read-only lookup dicts or tensors into helper functions costs almost zero extra RAM because Python passes object references rather than cloning megabytes of data.",
              snippet: `SHARED_CONFIG = load_big_rules()\nhandle_request(SHARED_CONFIG)  # zero-copy reference pass`,
            },
            commonMistakes: [
              {
                wrong: "Assuming `y = x` creates an independent copy of nested objects",
                right: "Use `copy.deepcopy(x)` when you truly need an isolated clone of nested lists/dicts",
                why: "`y = x` only attaches a second name tag to the same object in memory.",
              },
            ],
            miniTask:
              "Add `print(id(x), id(y))` on line 5 to see their memory addresses diverge after `x = 20`.",
            keyTakeaways: [
              "Assignment (`x = 10`) sticks a label onto an object in memory.",
              "`y = x` gives two labels to the exact same object.",
              "Reassigning `x = 20` only moves `x`; `y` stays on `10`.",
            ],
          },
          hinglish: {
            definition:
              "Python mein variable ek dynamic name label (reference) hota hai jo heap memory mein rakhe object par point karta hai—fixed bytes ka dabba nahi.",
            whyCreated:
              "Dynamic referencing isliye banayi gayi taaki Python mein bina pehle type (`int`, `char`) declare kiye kisi bhi size ka object bina extra copy kiye pass aur reuse ho sake.",
            summary:
              "Python mein variable koi dabba nahi hota—woh bas ek naam ka tag (sticky note) hota hai jo memory mein rakhe object par chipka hota hai.",
            humanGuide: [
              "Memory ke andar `10` ek alag object ki tarah rehta hai, aur `x = 10` bas us `10` par `x` tag chipka deta hai. `y = x` likhne par koi copy nahi banti—usi `10` par `y` tag bhi chipak jata hai.",
              "Jab `x = 20` karte ho, to `x` naye `20` par shift ho jata hai, aur `y` abhi bhi `10` par hi chipka rehta hai!",
            ],
            lineByLine: [
              { code: "x = 10", meaning: "Memory mein `10` object bana aur uspar `x` label chipka." },
              { code: "y = x", meaning: "Koi copy nahi bani—`y` bhi usi `10` par chipak gaya." },
              { code: 'print("Before:", id(x) == id(y))', meaning: "Dono ka memory address ek hi hai, isliye `True` print hoga." },
              { code: "x = 20", meaning: "`x` naye `20` par shift hua, par `y` abhi bhi `10` par hai." },
            ],
            productionUseCase: {
              title: "Zero-Copy Data Sharing in Backend & ML",
              scenario:
                "Django/FastAPI ya AI pipelines mein jab aap bade config dicts ya tensors ko functions mein pass karte ho, Python data ko copy nahi karta—sirf reference pass karta hai, jisse RAM aur speed dono bachte hain.",
              snippet: `SHARED_CONFIG = load_big_rules()\nhandle_request(SHARED_CONFIG)  # zero-copy reference`,
            },
            commonMistakes: [
              {
                wrong: "Sochna ki `b = a` se list/dict ki alag copy ban gayi",
                right: "Alag independent copy chahiye to `a.copy()` ya `copy.deepcopy(a)` use karo",
                why: "`b = a` sirf ek naya label lagata hai—dono ek hi object ko point karte hain.",
              },
            ],
            miniTask:
              "Line 5 par `print(id(x), id(y))` add karke Run karo aur dekho dono ke IDs alag kaise hue.",
            keyTakeaways: [
              "`x = 10` memory ke object par label chipkata hai.",
              "`y = x` dono labels ko ek hi object se jodta hai.",
              "`x = 20` karne se sirf `x` shift hota hai, `y` nahi.",
            ],
          },
        },
        codeExample: `x = 10\ny = x\nprint("Before:", id(x) == id(y))\nx = 20\nprint("After:", x, y)`,
        quiz: {
          prompt: "Quick Check: Predict the Output",
          code: `x = 10\ny = x\nx = 20\nprint(y)`,
          options: [
            { id: "a", label: "10" },
            { id: "b", label: "20" },
            { id: "c", label: "None" },
            { id: "d", label: "NameError" },
          ],
          correctId: "a",
          explanationCorrect:
            "Reassigning `x = 20` only moves label `x` to `20`; `y` still points to `10`.",
          explanationWrong:
            "`y = x` bound `y` to `10`. Moving `x` to `20` leaves `y` untouched.",
          explanationCorrectHinglish:
            "Bilkul sahi! `x = 20` karne se sirf `x` shift hua, `y` abhi bhi `10` par hai.",
          explanationWrongHinglish:
            "`y = x` ne `y` ko `10` par lagaya tha—`x` badalne se `y` nahi badalta!",
        },
      },
      {
        slug: "python-mutable-immutable",
        title: "Data Types & Mutable vs Immutable Objects",
        readTime: "5 min",
        difficulty: "Beginner",
        type: "Visualizer",
        visualizer: "mutable",
        summary:
          "See why modifying a list changes all aliases pointing to it, while changing a string or tuple creates a brand-new object.",
        keyTakeaways: [
          "Immutable types: `int`, `float`, `str`, `tuple`, `bool`.",
          "Mutable types: `list`, `dict`, `set`.",
          "In-place mutation keeps the same memory address.",
        ],
        explain: {
          en: {
            definition:
              "Mutable objects (`list`, `dict`, `set`) allow in-place value changes at the same memory identity, whereas immutable objects (`int`, `str`, `tuple`) cannot change after creation.",
            whyCreated:
              "Immutability guarantees safety for numbers, dictionary keys, and cached strings, while mutable containers let large datasets grow without copying the entire collection every step.",
            summary:
              "Mutable objects let you edit them in place like a whiteboard; immutable objects are printed in ink—to change one, Python makes a new copy.",
            humanGuide: [
              "Imagine sharing a Google Doc (`alias = nums`). If your friend appends `3`, you both see it—that's mutable types (`list`, `dict`, `set`).",
              "Strings, ints, and tuples are immutable: `s = s + '!'` creates a brand-new string object and leaves `t` holding `'hi'`.",
            ],
            lineByLine: [
              { code: "nums = [1, 2]", meaning: "Allocates a mutable `list` object in heap memory." },
              { code: "alias = nums", meaning: "`alias` points to the exact same list (no copy created)." },
              { code: "alias.append(3)", meaning: "Mutates the shared list in place at the same memory address." },
              { code: 'print("nums:", nums)', meaning: "Prints `[1, 2, 3]` because `nums` sees the in-place edit too." },
            ],
            productionUseCase: {
              title: "Avoiding Shared State Bugs Across API Requests",
              scenario:
                "Production bugs often happen when a helper mutates a request payload dict or global cache list passed in by reference. Returning fresh copies (`{**cfg, 'env': 'prod'}`) or using tuples keeps services thread-safe and predictable.",
              snippet: `safe_payload = {**incoming_payload, "verified": True}`,
            },
            commonMistakes: [
              {
                wrong: "backup = users; backup.pop()  # mutates original users!",
                right: "backup = users.copy(); backup.pop()",
                why: "Simple assignment only creates an alias; `.copy()` makes a shallow clone before mutating.",
              },
            ],
            miniTask:
              "Change `alias = nums` to `alias = nums.copy()` and verify `nums` stays `[1, 2]`.",
            keyTakeaways: [
              "Mutable (`list`, `dict`, `set`): in-place edits affect all aliases.",
              "Immutable (`int`, `str`, `tuple`): operations create a new object.",
              "Check `id(obj)` to see if an object was mutated or replaced.",
            ],
          },
          hinglish: {
            definition:
              "Mutable objects (`list`, `dict`, `set`) memory mein wahin edit ho jate hain, jabki immutable objects (`int`, `str`, `tuple`) ek baar banne ke baad nahi badal sakte.",
            whyCreated:
              "Donon zaroori hain: immutability strings/numbers aur dict keys ko safe rakhti hai, jabki mutability badi lists ko bina baar-baar copy kiye update karne deti hai.",
            summary:
              "Mutable objects ek shared whiteboard jaise hote hain, jabki immutable objects patthar ki lakeer jaise—badalna hai to naya object banana padega.",
            humanGuide: [
              "Shared Google Doc (`alias = nums`) mein `alias.append(3)` karne se `nums` mein bhi badlav dikhta hai (`list`, `dict`, `set` mutable hain).",
              "`str`, `int`, `tuple` immutable hote hain: `s = s + '!'` purana `'hi'` nahi badalta, balki nayi string banata hai!",
            ],
            lineByLine: [
              { code: "nums = [1, 2]", meaning: "Memory mein ek mutable list `[1, 2]` bani." },
              { code: "alias = nums", meaning: "`alias` aur `nums` dono ek hi list ko point kar rahe hain." },
              { code: "alias.append(3)", meaning: "List ko in-place badla gaya—address same raha." },
              { code: 'print("nums:", nums)', meaning: "`nums` mein bhi `[1, 2, 3]` print hoga." },
            ],
            productionUseCase: {
              title: "API Payload Mutation Bugs Se Bachav",
              scenario:
                "Production servers mein agar ek function kisi shared config dict ya user list ko in-place modify kar de, to agle requests ka data corrupt ho jata hai! Isliye naya dict `{**cfg, 'debug': False}` banana safe hota hai.",
              snippet: `safe_payload = {**incoming_payload, "verified": True}`,
            },
            commonMistakes: [
              {
                wrong: "backup = users; backup.pop()  # original bhi badal gaya!",
                right: "backup = users.copy(); backup.pop()",
                why: "`=` copy nahi banata—edit karne se pehle `.copy()` lagana zaroori hai.",
              },
            ],
            miniTask:
              "`alias = nums` ko `alias = nums.copy()` karke Run karo aur dekho `nums` safe rehta hai.",
            keyTakeaways: [
              "Mutable (`list`, `dict`, `set`): in-place change saare aliases par dikhta hai.",
              "Immutable (`int`, `str`, `tuple`): hamesha naya object banta hai.",
              "Doubt ho to `id()` check karo.",
            ],
          },
        },
        codeExample: `nums = [1, 2]\nalias = nums\nalias.append(3)\nprint("nums:", nums)`,
        quiz: {
          prompt: "Quick Check: Predict the Output",
          code: `s = "hi"\nt = s\ns = s + "!"\nprint(t)`,
          options: [
            { id: "a", label: '"hi!"' },
            { id: "b", label: '"hi"' },
            { id: "c", label: "TypeError" },
            { id: "d", label: '["h", "i"]' },
          ],
          correctId: "b",
          explanationCorrect:
            "Strings are immutable! `s + '!'` creates a new string and rebinds `s`, leaving `t` at `'hi'`.",
          explanationWrong:
            "Because `str` is immutable, `t` stays `'hi'`.",
          explanationCorrectHinglish:
            "Sahi! String immutable hoti hai, isliye `t` `'hi'` hi rahega.",
          explanationWrongHinglish:
            "`str` immutable hai—`s + '!'` nayi string banata hai, `t` nahi badalta!",
        },
      },
      {
        slug: "python-control-flow-truthiness",
        title: "Conditionals (`if/elif/else`), Truthiness & `is` vs `==`",
        readTime: "5 min",
        difficulty: "Beginner",
        type: "Interactive",
        summary:
          "Understand what Python treats as Falsy (`[]`, `''`, `0`, `None`), why `is None` beats `== None`, and how `or`/`and` short-circuit.",
        keyTakeaways: [
          "Empty containers (`[]`, `{}`, `''`, `set()`) and `0` / `None` evaluate to `False`.",
          "Always use `is None` / `is not None` for identity checks.",
          "`a or b` returns the first truthy value (watch out when `0` is valid!).",
        ],
        explain: {
          en: {
            definition:
              "Control flow (`if/elif/else`) branches execution using boolean evaluation (Truthiness), where `==` compares values and `is` checks exact object identity (`is None`).",
            whyCreated:
              "Truthiness removes repetitive `len(x) > 0` boilerplate, while keeping `is` separate from `==` prevents bugs when objects customize equality checks.",
            summary:
              "In Python, you don't need `if len(items) > 0:`—every value already knows whether it is empty (Falsy) or non-empty (Truthy).",
            humanGuide: [
              "Empty values (`[]`, `{}`, `''`, `0`, `None`) are Falsy; everything else is Truthy. So `if not items:` cleanly checks if a list is empty.",
              "Use `==` for value equality and `is` for `None` (`if user is None:`). And remember `port = env_port or 8080` treats `0` as Falsy—use `if env_port is None:` when `0` is valid!",
            ],
            lineByLine: [
              { code: "items = []", meaning: "Empty list, which Python treats as Falsy." },
              { code: "if not items:", meaning: "Pythonic way to check emptiness without `len(items) == 0`." },
              { code: "val = 0", meaning: "`0` is Falsy too, even when `0` might be a real user input!" },
              { code: "safe = 10 if val is None else val", meaning: "Checks `is None` explicitly so `0` is preserved instead of replaced by `10`." },
            ],
            productionUseCase: {
              title: "Handling `0` Discounts & Feature Flags in Checkout APIs",
              scenario:
                "A classic production bug in e-commerce: writing `discount = req_discount or 10` accidentally gives 10% off when `req_discount` is `0`! Checking `if req_discount is None:` preserves `0` cleanly.",
              snippet: `discount = 10 if req.get("discount") is None else req["discount"]`,
            },
            commonMistakes: [
              {
                wrong: "if user == None:  # or: timeout = cfg_timeout or 30",
                right: "if user is None:  # and: 30 if cfg_timeout is None else cfg_timeout",
                why: "`is None` checks exact singleton identity and cannot be fooled by custom `__eq__`, while `is None` avoids overwriting `0`.",
              },
            ],
            miniTask:
              "Test changing `val = 0` to `val = None` and also try `val or 10` to see the difference!",
            keyTakeaways: [
              "Write `if not items:` instead of `if len(items) == 0:`.",
              "`==` checks value; `is` checks identity (`is None`).",
              "Be careful with `or` defaults when `0` or `''` is valid.",
            ],
          },
          hinglish: {
            definition:
              "Control flow (`if/elif/else`) Truthiness ke basis par code branch karta hai—jahan `==` values check karta hai aur `is` exact memory identity (`is None`).",
            whyCreated:
              "Truthiness `len(items) > 0` jaisi lambi lines hatane ke liye banaya gaya, aur `is` operator singleton `None` ko fast aur reliable check karne ke liye.",
            summary:
              "Python mein `if len(items) > 0:` likhne ki zaroorat nahi—har khali cheez (`[]`, `''`, `0`, `None`) apne aap Falsy hoti hai.",
            humanGuide: [
              "`if not items:` seedha check kar leta hai ki list khali hai ya nahi. Aur `None` check karne ke liye hamesha `is None` likho (`==` nahi).",
              "`timeout = user_timeout or 30` mein agar user `0` de to `0` Falsy hone se `30` lag jata hai—isliye `0` valid ho to `if user_timeout is None:` use karo.",
            ],
            lineByLine: [
              { code: "items = []", meaning: "Khali list, jise Python Falsy maanta hai." },
              { code: "if not items:", meaning: "`len(items) == 0` ki jagah clean Pythonic empty check." },
              { code: "val = 0", meaning: "`0` bhi Falsy hai, bhale hi woh valid user number ho." },
              { code: "safe = 10 if val is None else val", meaning: "`is None` check lagane se `0` overwrite hone se bach gaya." },
            ],
            productionUseCase: {
              title: "E-Commerce Checkout Mein `0%` Discount Bug",
              scenario:
                "Agar backend API mein `discount = user_discount or 10` likh diya aur kisi product par `0` discount bheja gaya, to `0` Falsy hone ki wajah se customer ko galti se `10%` off mil jayega! `is None` is bug ko rokta hai.",
              snippet: `discount = 10 if req.get("discount") is None else req["discount"]`,
            },
            commonMistakes: [
              {
                wrong: "if user == None:  # ya `timeout = val or 30`",
                right: "if user is None:  # aur `30 if val is None else val`",
                why: "`is None` PEP-8 standard hai aur `val or 30` galti se `0` ko replace kar deta hai.",
              },
            ],
            miniTask:
              "`val = 0` ki jagah `val = None` karke aur phir `val or 10` likh kar farq dekho.",
            keyTakeaways: [
              "`if not items:` sabse clean empty check hai.",
              "Value ke liye `==`, `None` ke liye `is None`.",
              "`0` valid ho to `or` default se bacho.",
            ],
          },
        },
        codeExample: `items = []\nif not items:\n    print("Cart is empty!")\n\nval = 0\nsafe = 10 if val is None else val\nprint("Preserved zero:", safe)`,
        quiz: {
          prompt: "Quick Check: What does `[] or 'fallback'` evaluate to?",
          code: `result = [] or "fallback"\nprint(result)`,
          options: [
            { id: "a", label: "True" },
            { id: "b", label: "[]" },
            { id: "c", label: '"fallback"' },
            { id: "d", label: "False" },
          ],
          correctId: "c",
          explanationCorrect:
            "`[]` is Falsy, so `or` returns the second operand `'fallback'`.",
          explanationWrong:
            "Python's `or` returns the operand value itself (`'fallback'`), not a boolean.",
          explanationCorrectHinglish:
            "Bilkul sahi! `[]` Falsy hai, isliye `or` `'fallback'` return karega.",
          explanationWrongHinglish:
            "`or` True/False nahi, balki pehli Truthy value `'fallback'` return karta hai!",
        },
      },
      {
        slug: "python-loops-comprehensions",
        title: "Loops (`for`/`while`), `enumerate`, `zip` & Comprehensions",
        readTime: "6 min",
        difficulty: "Beginner",
        type: "Interactive",
        summary:
          "Master `for` and `while` loops, `break`/`continue`, `enumerate`, `zip`, and crisp list/dict comprehensions.",
        keyTakeaways: [
          "`enumerate(items)` gives `(index, value)` cleanly without manual counters.",
          "`zip(a, b)` pairs elements across multiple iterables.",
          "List & dict comprehensions build transformed collections in one readable line.",
        ],
        explain: {
          en: {
            definition:
              "Loops (`for`/`while`) repeat blocks over iterables or conditions, while `enumerate`, `zip`, and comprehensions iterate and construct collections cleanly without manual index counters.",
            whyCreated:
              "Manual index loops (`for i = 0; i < n; i++`) cause frequent off-by-one bugs; Python created iterator-first loops and comprehensions for safer, faster, readable transforms.",
            summary:
              "Stop writing `for i in range(len(nums)):`—Python gives you `enumerate`, `zip`, and comprehensions so your loops read like plain English.",
            humanGuide: [
              "Use `for idx, name in enumerate(names):` for index + value, and `zip(names, scores)` to walk two lists side by side.",
              "Instead of `res = []` + `.append()`, write `[x * 2 for x in nums if x > 0]`. Just avoid nesting 3 loops in one comprehension so code stays readable!",
            ],
            lineByLine: [
              { code: 'names = ["Aarav", "Meera", "Kabir"]', meaning: "First parallel sequence of student names." },
              { code: "for idx, (name, score) in enumerate(zip(names, scores), start=1):", meaning: "Pairs each name with its score via `zip()` while `enumerate(..., start=1)` adds 1-based numbering." },
              { code: "top = {n: s for n, s in zip(names, scores) if s >= 85}", meaning: "Dict comprehension filtering only top scorers (`>= 85`) in one line." },
            ],
            productionUseCase: {
              title: "Transforming API Response Records & CSV Columns",
              scenario:
                "Backend services use dict/list comprehensions daily to reshape raw SQL rows or CSV header+value pairs (`dict(zip(headers, row))`) and filter active users before returning JSON responses.",
              snippet: `active_emails = [u["email"].lower() for u in users if u["is_active"]]`,
            },
            commonMistakes: [
              {
                wrong: "Modifying a list while iterating over it (`for x in nums: nums.remove(x)`)",
                right: "nums = [x for x in nums if keep(x)]",
                why: "Removing items shifts indexes mid-loop, causing Python to silently skip elements.",
              },
            ],
            miniTask:
              "Lower the threshold from `s >= 85` to `s >= 75` so Kabir also appears in `top`.",
            keyTakeaways: [
              "Use `enumerate()` for index + value, `zip()` for parallel loops.",
              "Comprehensions are faster and cleaner than `.append()` loops.",
              "Use `break` to exit early and `continue` to skip to next iteration.",
            ],
          },
          hinglish: {
            definition:
              "Loops (`for`/`while`) repetitive kaam chalate hain, aur `enumerate`, `zip`, comprehensions bina manual `i = 0` counter ke clean data loops aur lists banate hain.",
            whyCreated:
              "C-style `i = 0; i < n` loops mein aksar off-by-one bugs aate hain—Python ne direct iteration aur comprehensions code ko chhota, fast aur bug-free banane ke liye diye.",
            summary:
              "`for i in range(len(nums)):` likhna band karo—`enumerate`, `zip`, aur comprehensions se aapka code ekdam saaf ho jata hai.",
            humanGuide: [
              "`enumerate(names)` index aur item dono ek saath deta hai, aur `zip(names, scores)` 2 lists ko pair banakar chalata hai.",
              "`res = []` + `.append()` ke bajaye `[x * 2 for x in nums if x > 0]` likho—bas bahut zyada nested loops ek line mein mat daalna.",
            ],
            lineByLine: [
              { code: 'names = ["Aarav", "Meera", "Kabir"]', meaning: "Naam aur marks ki 2 alag lists banayi." },
              { code: "for idx, (name, score) in enumerate(zip(names, scores), start=1):", meaning: "`zip()` dono lists ka pair banata hai aur `enumerate` 1 se numbering deta hai." },
              { code: "top = {n: s for n, s in zip(names, scores) if s >= 85}", meaning: "Ek hi line ki dict comprehension se `>= 85` wale toppers nikale." },
            ],
            productionUseCase: {
              title: "CSV Rows aur API JSON Reshape Karna",
              scenario:
                "Real backend code mein database rows ya CSV headers ko dict banane ke liye `dict(zip(headers, row))` aur JSON payload clean karne ke liye list/dict comprehensions roz use hote hain.",
              snippet: `active_emails = [u["email"].lower() for u in users if u["is_active"]]`,
            },
            commonMistakes: [
              {
                wrong: "Loop chalate waqt list se `.remove()` karna (`for x in nums: nums.remove(x)`)",
                right: "nums = [x for x in nums if keep(x)]",
                why: "Chalti loop mein item hatane se index khisak jata hai aur agla element skip ho jata hai!",
              },
            ],
            miniTask:
              "Threshold `s >= 85` ko `s >= 75` karke Run karo aur `top` dictionary dekho.",
            keyTakeaways: [
              "Index ke liye `enumerate()`, parallel iteration ke liye `zip()`.",
              "Transform + filter ke liye list/dict comprehension best hai.",
              "Loop beech mein rokne ke liye `break`, skip karne ke liye `continue`.",
            ],
          },
        },
        codeExample: `names = ["Aarav", "Meera", "Kabir"]\nscores = [88, 95, 79]\n\nfor idx, (name, score) in enumerate(zip(names, scores), start=1):\n    print(f"{idx}. {name} -> {score}")\n\ntop = {n: s for n, s in zip(names, scores) if s >= 85}\nprint("Top scorers:", top)`,
        quiz: {
          prompt: "Quick Check: Dict comprehension output",
          code: `nums = [1, 2, 3, 4]\nd = {x: x * x for x in nums if x % 2 == 0}\nprint(d)`,
          options: [
            { id: "a", label: "{1: 1, 2: 4, 3: 9, 4: 16}" },
            { id: "b", label: "{2: 4, 4: 16}" },
            { id: "c", label: "[4, 16]" },
            { id: "d", label: "{4, 16}" },
          ],
          correctId: "b",
          explanationCorrect:
            "Only even numbers (2 and 4) pass `if x % 2 == 0`, producing `{2: 4, 4: 16}`.",
          explanationWrong:
            "Notice the `if x % 2 == 0` filter and `{k: v}` syntax: `{2: 4, 4: 16}`.",
          explanationCorrectHinglish:
            "Bilkul sahi! Sirf even numbers (2 aur 4) filter pass karke `{2: 4, 4: 16}` banayenge.",
          explanationWrongHinglish:
            "Filter `if x % 2 == 0` dekho—sirf `{2: 4, 4: 16}` dict banegi!",
        },
      },
    ],
  },
  {
    id: "py-functions",
    title: "Module 2: Functions, Functional Python, Decorators & Recursion",
    description:
      "Functions, `pass`, `*args`/`**kwargs`, LEGB scope, `map`/`filter`/`reduce`, decorators & recursion.",
    status: "in_progress",
    lessons: [
      {
        slug: "python-functions-pass-return",
        title: "Functions, `pass`, Docstrings & Return Values",
        readTime: "4 min",
        difficulty: "Beginner",
        type: "Interactive",
        summary:
          "Write clean reusable functions, understand `None` implicit returns, return multiple values as tuples, and use `pass` placeholders.",
        keyTakeaways: [
          "A function without `return` automatically returns `None`.",
          "`return min_val, max_val` returns a tuple you can unpack immediately.",
          "`pass` is a no-op placeholder when sketching empty functions or classes.",
        ],
        explain: {
          en: {
            definition:
              "A function (`def`) is a named reusable unit of logic accepting inputs, returning output (defaulting to `None`), or using `pass` as an intentional empty body placeholder.",
            whyCreated:
              "Functions prevent copy-pasting the same logic across scripts, isolate unit tests, and let large teams break complex systems into small readable building blocks.",
            summary:
              "Functions package reusable logic once—return values cleanly (even multiple at once via tuple unpacking) instead of printing everything inside.",
            humanGuide: [
              "Beginners often `print()` inside functions instead of `return`ing values—which makes the result impossible to reuse in calculations or tests! Prefer `return`ing data.",
              "Python lets you return multiple values effortlessly: `return low, high` creates a tuple `(low, high)` that callers unpack with `lo, hi = stats(nums)`.",
              "When sketching a function stub before writing its body, write `pass` (or `...`) so Python doesn't raise an `IndentationError`.",
            ],
            lineByLine: [
              { code: "if not nums: return None, None", meaning: "Early guard returning a 2-tuple of `None` so unpacking `lo, hi = ...` still works safely." },
              { code: "return min(nums), max(nums)", meaning: "Returns two values packed into a tuple in one clean line." },
              { code: "def todo_future_feature(): pass", meaning: "No-op placeholder that lets a stub function exist without syntax errors." },
              { code: "lo, hi = min_max([14, 3, 29, 8])", meaning: "Tuple unpacking splits the returned pair directly into `lo` and `hi`." },
            ],
            productionUseCase: {
              title: "Clean Service Functions & Early Returns",
              scenario:
                "In production web services, business helpers validate inputs with early `return` guards and return structured results (never raw `print()`), so route handlers and `pytest` unit tests can assert return values cleanly.",
              snippet: `def parse_price(raw: str) -> tuple[bool, float]:\n    if not raw.isdigit(): return False, 0.0\n    return True, float(raw)`,
            },
            commonMistakes: [
              {
                wrong: "def add(a, b): print(a + b)  # total = add(2, 3) * 10 crashes!",
                right: "def add(a, b): return a + b",
                why: "Printing writes to stdout and returns `None`, which raises `TypeError` if the caller uses the result.",
              },
            ],
            miniTask:
              "Call `min_max([])` and observe how the early guard prevents `ValueError: min() iterable argument is empty`.",
            keyTakeaways: [
              "Return values from functions rather than just printing inside them.",
              "Forgetting `return` returns `None`.",
              "Use `pass` as an empty body placeholder while prototyping.",
            ],
          },
          hinglish: {
            definition:
              "Function (`def`) reusable logic ka ek block hota hai jo inputs lekar result `return` karta hai (aur `pass` khali skeleton function rakhne ka keyword hai).",
            whyCreated:
              "Ek hi calculation ko 10 jagah copy-paste karne se bachne, bugs ek jagah fix karne, aur code ko modular/testable banane ke liye functions banaye gaye.",
            summary:
              "Functions code ko reusable banate hain—andar `print()` karne ke bajaye `return` karo, aur ek saath multiple values return karne ke liye tuple unpacking use karo.",
            humanGuide: [
              "Beginners aksar function ke andar `print()` kar dete hain aur `return` bhool jate hain—aise function ka output aage use nahi ho sakta aur default `None` return hota hai!",
              "Python mein `return low, high` likhne par ek tuple return hota hai, jisse caller `lo, hi = min_max(nums)` likh kar seedha unpack kar sakta hai.",
              "Aur agar function ka naam likh kar body baad mein likhni ho, to `pass` likh do taaki syntax error na aaye.",
            ],
            lineByLine: [
              { code: "if not nums: return None, None", meaning: "Khali list aane par early guard tuple `(None, None)` deta hai taaki unpacking crash na ho." },
              { code: "return min(nums), max(nums)", meaning: "Do values ek tuple mein pack karke ek saath return ki." },
              { code: "def todo_future_feature(): pass", meaning: "Khali function structure rakhne ke liye `pass` placeholder." },
              { code: "lo, hi = min_max([14, 3, 29, 8])", meaning: "Tuple unpacking se seedha `lo` aur `hi` alag variables mein aa gaye." },
            ],
            productionUseCase: {
              title: "Testable Backend Helpers & Early Return Guards",
              scenario:
                "Production APIs mein helper functions kabhi `print()` par depend nahi karte—woh validation fail hone par early `return` karte hain aur valid data ya `(ok, result)` tuple return karte hain taaki unit tests unhe verify kar sakein.",
              snippet: `def parse_price(raw: str) -> tuple[bool, float]:\n    if not raw.isdigit(): return False, 0.0\n    return True, float(raw)`,
            },
            commonMistakes: [
              {
                wrong: "def add(a, b): print(a + b)  # add(2, 3) + 5 crash hoga!",
                right: "def add(a, b): return a + b",
                why: "`print` kuch return nahi karta, to `None + 5` par `TypeError` aata hai.",
              },
            ],
            miniTask:
              "`min_max([])` call karke print karo aur dekho early guard empty list par error kaise rokta hai.",
            keyTakeaways: [
              "Data calculations wale functions mein `print` ke bajaye `return` karo.",
              "`return` na ho to function `None` deta hai.",
              "Empty function/class stub ke liye `pass` use hota hai.",
            ],
          },
        },
        codeExample: `def min_max(nums):\n    if not nums:\n        return None, None\n    return min(nums), max(nums)\n\ndef todo_future_feature():\n    pass\n\nlo, hi = min_max([14, 3, 29, 8])\nprint(f"Min: {lo}, Max: {hi}")\nprint("Empty stub returns:", todo_future_feature())`,
        quiz: {
          prompt: "Quick Check: Function without `return`",
          code: `def greet(name):\n    print("Hi", name)\n\nx = greet("Aarav")\nprint(x)`,
          options: [
            { id: "a", label: '"Hi Aarav"' },
            { id: "b", label: "None" },
            { id: "c", label: "Error" },
            { id: "d", label: '""' },
          ],
          correctId: "b",
          explanationCorrect:
            "`greet` prints `'Hi Aarav'` and hits the end with no `return`, so `x` receives `None`.",
          explanationWrong:
            "Every Python function without an explicit `return` returns `None`.",
          explanationCorrectHinglish:
            "Bilkul sahi! `greet` mein `return` nahi hai, isliye `x` mein `None` save hoga.",
          explanationWrongHinglish:
            "`print()` sirf screen par dikhata hai, return nahi karta—isliye `x` ko `None` milega!",
        },
      },
      {
        slug: "python-args-scope-legb",
        title: "`*args`, `**kwargs`, Default Trap & LEGB Scope",
        readTime: "6 min",
        difficulty: "Intermediate",
        type: "Interactive",
        summary:
          "Learn flexible function signatures, why `def f(x=[])` is a famous bug, and Python's LEGB variable lookup order.",
        keyTakeaways: [
          "`*args` collects extra positional args as a `tuple`; `**kwargs` collects keyword args as a `dict`.",
          "Never use a mutable default (`def add(items=[])`); use `None` instead.",
          "Python looks up names in LEGB order: Local → Enclosing → Global → Built-in.",
        ],
        explain: {
          en: {
            definition:
              "`*args` collects extra positional arguments into a tuple, `**kwargs` collects keyword arguments into a dict, and LEGB defines the Local -> Enclosing -> Global -> Built-in variable lookup order.",
            whyCreated:
              "APIs and wrappers often forward unknown options without breaking callers (`*args`/`**kwargs`), while strict LEGB scoping stops functions from silently overwriting global state.",
            summary:
              "Master `*args`/`**kwargs` for reusable APIs, dodge the #1 Python interview trap (`def f(items=[])`), and know how Python resolves variable names.",
            humanGuide: [
              "`def add_item(x, bucket=[]):` creates `[]` ONCE at definition time—so every caller accidentally shares and pollutes the exact same list across requests! Always default to `None` and create `[]` inside.",
              "`*args` packs extra positional arguments into a tuple; `**kwargs` packs keyword arguments into a dict. Variable names resolve in strict LEGB order: Local → Enclosing → Global → Built-in.",
            ],
            lineByLine: [
              { code: `def log_event(event, *tags, **meta):`, meaning: "`event` is required, `*tags` captures extra positional values as a tuple, `**meta` captures `k=v` pairs as a dict." },
              { code: `items=None`, meaning: "Safe sentinel default so each function call gets its own fresh list." },
              { code: `if items is None: items = []`, meaning: "Creates a brand-new list per call instead of sharing one across all calls." },
            ],
            productionUseCase: {
              title: "Structured Microservice Logging & SDK Wrappers",
              scenario: "Production SDKs and middleware use `*args, **kwargs` to forward flexible metadata (`user_id=42, region='ap-south'`) without breaking callers when new fields are added.",
              snippet: `def track(event: str, **ctx):\n    print({"event": event, **ctx})\n\ntrack("checkout_paid", user_id=9, amount=499)`,
            },
            commonMistakes: [
              {
                wrong: `def add_role(role, roles=[]): roles.append(role)`,
                right: `def add_role(role, roles=None): roles = [] if roles is None else roles`,
                why: "Mutable default `[]` persists across HTTP requests in production web servers—leaking one user's roles into the next user's session!",
              },
            ],
            miniTask: "Call `log_event` with 3 tags and `env='prod'` in the sandbox and check the output.",
            keyTakeaways: [
              "Never put `[]` or `{}` as a default parameter; use `None`.",
              "`*args` = tuple; `**kwargs` = dict.",
              "Scope lookup order is LEGB.",
            ],
          },
          hinglish: {
            definition:
              "`*args` extra positional inputs ko tuple mein aur `**kwargs` keyword inputs ko dict mein pack karta hai, jabki LEGB scope rule (Local -> Enclosing -> Global -> Built-in) batata hai variable kahan se milega.",
            whyCreated:
              "Flexible helper wrappers banane ke liye `*args`/`**kwargs` bane, aur LEGB rule isliye bana taaki functions ke local variables global code se na takrayein.",
            summary:
              "`*args`/`**kwargs` se flexible functions banao, `def f(items=[])` wale famous bug se bacho, aur Global/Local (LEGB) scope samjho.",
            humanGuide: [
              "`def add_item(x, bucket=[]):` mein `[]` sirf file load hote time EK BAAR banta hai—isliye har user call same list share karne lagti hai! Hamesha `bucket=None` lo aur andar nayi list banao.",
              "`*args` extra values ko tuple aur `**kwargs` `key=value` ko dict mein pakadta hai. Variable lookup LEGB order (Local → Enclosing → Global → Built-in) mein hota hai.",
            ],
            lineByLine: [
              { code: `def log_event(event, *tags, **meta):`, meaning: "`event` fixed hai, `*tags` baaki values tuple mein aur `**meta` `key=val` dict mein leta hai." },
              { code: `items=None`, meaning: "Safe default value taaki har call ko alag list mile." },
              { code: `if items is None: items = []`, meaning: "Jab caller list na de tab andar nayi list banata hai." },
            ],
            productionUseCase: {
              title: "Analytics Events & API Middleware Wrappers",
              scenario: "Backend APIs mein `**kwargs` aur `*args` lagakar analytics events (`user_id=9, plan='pro'`) forward kiye jate hain taaki har naya field add hone par purane callers na tootein.",
              snippet: `def track(event: str, **ctx):\n    print({"event": event, **ctx})\n\ntrack("checkout_paid", user_id=9, amount=499)`,
            },
            commonMistakes: [
              {
                wrong: `def add_role(role, roles=[]): roles.append(role)`,
                right: `def add_role(role, roles=None): roles = [] if roles is None else roles`,
                why: "Web servers par mutable default `[]` har request ke beech data leak kar deta hai—ek user ka data doosre user mein chala jayega!",
              },
            ],
            miniTask: "`log_event` mein apna naya tag aur `env='prod'` pass karke run karo.",
            keyTakeaways: [
              "Default argument mein `[]`/`{}` nahi, `None` do.",
              "`*args` tuple aur `**kwargs` dict banata hai.",
              "Lookup order: Local → Enclosing → Global → Built-in.",
            ],
          },
        },
        codeExample: `def log_event(event, *tags, **meta):\n    print("Event:", event, "| Tags:", tags, "| Meta:", meta)\n\nlog_event("signup", "web", "india", plan="pro")\n\ndef safe_append(val, items=None):\n    if items is None:\n        items = []\n    items.append(val)\n    return items\n\nprint(safe_append(1), safe_append(2))`,
        quiz: {
          prompt: "Quick Check: The Mutable Default Trap",
          code: `def f(x, bag=[]):\n    bag.append(x)\n    return bag\n\nprint(f(1), f(2))`,
          options: [
            { id: "a", label: "[1] [2]" },
            { id: "b", label: "[1] [1, 2]" },
            { id: "c", label: "[1, 2] [1, 2]" },
            { id: "d", label: "TypeError" },
          ],
          correctId: "c",
          explanationCorrect:
            "Both calls mutate the SAME default `bag` list created at `def` time, so `print` prints `[1, 2] [1, 2]`!",
          explanationWrong:
            "Both `f(1)` and `f(2)` return the same shared list, which becomes `[1, 2]` before `print` runs.",
          explanationCorrectHinglish:
            "Kamaal! Dono calls ne ek hi `bag` list mutate ki—isliye `[1, 2] [1, 2]` print hoga!",
          explanationWrongHinglish:
            "`f(1)` aur `f(2)` dono ek hi shared list return karte hain → `[1, 2] [1, 2]`!",
        },
      },
      {
        slug: "python-closures-lambdas",
        title: "First-Class Functions, Closures & `lambda`",
        readTime: "5 min",
        difficulty: "Intermediate",
        type: "Interactive",
        summary:
          "Functions in Python are regular objects you can pass around, sort with, and return from factory functions as closures.",
        keyTakeaways: [
          "Functions can be stored in variables and passed as `key=` arguments.",
          "A closure remembers enclosing variables after the outer function returns.",
          "Use `lambda` for short one-line callbacks like `sorted(users, key=lambda u: u['score'])`.",
        ],
        explain: {
          en: {
            definition:
              "First-class functions can be passed as values like numbers, `lambda` defines anonymous inline expressions, and closures retain enclosing variables after the outer function exits.",
            whyCreated:
              "Treating functions as values enables callbacks (`sorted(..., key=...)`), factory functions, and private state without creating full classes.",
            summary:
              "In Python, functions are values just like numbers or strings—you can pass them into `sorted()`, store them in dicts, or build closures.",
            humanGuide: [
              "Passing a function (`key=lambda u: u['age']`) hands `sorted()` a tiny recipe to compare items.",
              "A closure happens when an inner function remembers variables from its outer function like a backpack even after the outer function returns.",
            ],
            lineByLine: [
              { code: "def make_tax_calc(rate):", meaning: "Outer factory function accepting a custom tax rate." },
              { code: "def apply(amount): return round(amount * (1 + rate), 2)", meaning: "Inner function closing over `rate` even after `make_tax_calc` finishes." },
              { code: "gst_18 = make_tax_calc(0.18)", meaning: "Creates a specialized calculator function pre-configured with 18% GST." },
              { code: "sorted(items, key=lambda item: item[1], reverse=True)", meaning: "Passes an inline lambda extracting the price field (`item[1]`) for sorting." },
            ],
            productionUseCase: {
              title: "Configurable Middleware & Dynamic Sorting in APIs",
              scenario:
                "Web frameworks like Flask/FastAPI and payment billing pipelines use closures to generate pre-configured rate limiters, tax calculators, or permission checkers, while `lambda` powers dynamic `sorted(..., key=...)` API endpoints.",
              snippet: `top_products = sorted(products, key=lambda p: (p["rating"], -p["price"]), reverse=True)`,
            },
            commonMistakes: [
              {
                wrong: "funcs = [lambda: i for i in range(3)]  # all return 2 (late binding!)",
                right: "funcs = [lambda i=i: i for i in range(3)]",
                why: "Closures bind variables by name, not value at creation time—use a default argument `i=i` inside loops.",
              },
            ],
            miniTask:
              "Create `gst_5 = make_tax_calc(0.05)` and print `gst_5(1000)` alongside `gst_18(1000)`.",
            keyTakeaways: [
              "Pass functions without `()` to hand over the function object.",
              "Closures keep enclosing variables alive.",
              "Keep `lambda` short; use `def` for multi-line logic.",
            ],
          },
          hinglish: {
            definition:
              "First-class functions aam objects jaise pass ho sakte hain, `lambda` ek-line ka short function hai, aur closure outer function ke variables ko return hone ke baad bhi yaad rakhta hai.",
            whyCreated:
              "Chhote sort callbacks ke liye har baar `def` na likhna pade isliye `lambda` aaya, aur bina poori class banaye configured functions banane ke liye closures bane.",
            summary:
              "Python mein function bhi ek normal object hai—variable mein rakho, `sorted()` mein pass karo, ya inner closure banao.",
            humanGuide: [
              "`sorted(items, key=lambda x: x[1])` mein hum `sorted` ko comparison ka chhota formula de dete hain.",
              "Closure mein inner function outer function ke variable ko apne saath yaad rakhta hai!",
            ],
            lineByLine: [
              { code: "def make_tax_calc(rate):", meaning: "Outer factory function jo tax rate accept karta hai." },
              { code: "def apply(amount): return round(amount * (1 + rate), 2)", meaning: "Inner function outer `rate` ko closure mein band kar leta hai." },
              { code: "gst_18 = make_tax_calc(0.18)", meaning: "Ek specialized 18% GST calculator function taiyar hua." },
              { code: "sorted(items, key=lambda item: item[1], reverse=True)", meaning: "Price (`item[1]`) ke hisaab se descending sort karne ke liye inline `lambda`." },
            ],
            productionUseCase: {
              title: "Dynamic Tax Rules & API Multi-Field Sorting",
              scenario:
                "Billing engines mein har country/plan ke tax rules ke liye closures bante hain, aur e-commerce listing pages par price/rating sorting `sorted(..., key=lambda ...)` se hoti hai.",
              snippet: `top_products = sorted(products, key=lambda p: (p["rating"], -p["price"]), reverse=True)`,
            },
            commonMistakes: [
              {
                wrong: "funcs = [lambda: i for i in range(3)]  # teeno `2` return karenge!",
                right: "funcs = [lambda i=i: i for i in range(3)]",
                why: "Loop ke andar lambda aakhiri `i` yaad rakhta hai—`i=i` default argument har value freeze kar deta hai.",
              },
            ],
            miniTask:
              "`gst_5 = make_tax_calc(0.05)` banakar `gst_5(1000)` print karo.",
            keyTakeaways: [
              "Function pass karte waqt `()` mat lagao.",
              "Closure outer function ke variables ko zinda rakhta hai.",
              "Short one-liner ke liye `lambda` best hai.",
            ],
          },
        },
        codeExample: `def make_tax_calc(rate):\n    def apply(amount):\n        return round(amount * (1 + rate), 2)\n    return apply\n\ngst_18 = make_tax_calc(0.18)\nprint("With 18% GST:", gst_18(1000))\n\nitems = [("pen", 20), ("book", 120), ("bag", 450)]\nprint("By price:", sorted(items, key=lambda item: item[1], reverse=True))`,
        quiz: {
          prompt: "Quick Check: Closure output",
          code: `def outer(n):\n    return lambda x: x + n\n\nadd5 = outer(5)\nprint(add5(10))`,
          options: [
            { id: "a", label: "5" },
            { id: "b", label: "10" },
            { id: "c", label: "15" },
            { id: "d", label: "NameError" },
          ],
          correctId: "c",
          explanationCorrect:
            "The returned lambda captures `n = 5` in a closure, so `add5(10)` returns `15`.",
          explanationWrong:
            "`outer(5)` remembers `n = 5`, so `add5(10)` gives `15`.",
          explanationCorrectHinglish:
            "Sahi jawab! `outer(5)` ne `n = 5` capture kiya, to `add5(10)` = `15`.",
          explanationWrongHinglish:
            "Closure ki wajah se `n = 5` yaad rehta hai → `10 + 5 = 15`!",
        },
      },
      {
        slug: "python-map-filter-reduce",
        title: "`map()`, `filter()` & `functools.reduce()`",
        readTime: "5 min",
        difficulty: "Intermediate",
        type: "Interactive",
        summary:
          "Understand functional pipelines with `map`, `filter`, and `functools.reduce`, and when to prefer Pythonic comprehensions.",
        keyTakeaways: [
          "`map(fn, seq)` lazily applies `fn` to every element.",
          "`filter(pred, seq)` lazily keeps elements where `pred(x)` is Truthy.",
          "`functools.reduce(fn, seq)` folds a sequence down to one accumulated value.",
        ],
        explain: {
          en: {
            definition:
              "`map`, `filter`, and `functools.reduce` are functional higher-order primitives that transform, select, and fold sequences lazily.",
            whyCreated:
              "Inspired by Lisp/functional programming, they process streams one item at a time without creating temporary intermediate lists in RAM.",
            summary:
              "`map`, `filter`, and `reduce` let you transform, filter, and combine streams lazily—and knowing when to swap `map`/`filter` for comprehensions makes your Python idiomatic.",
            humanGuide: [
              "`map(str.upper, names)` applies a function to every element lazily (you wrap it in `list(...)` or loop over it to consume). `filter(lambda x: x > 0, nums)` keeps only matching elements.",
              "`functools.reduce` repeatedly combines pairs from left to right—like multiplying all numbers in a list or merging nested dicts.",
              "Pro tip: when you already have a simple expression, `[x * 2 for x in nums]` is usually easier to read than `list(map(lambda x: x * 2, nums))`—use `map` when passing an existing named function like `map(int, raw_tokens)`!",
            ],
            lineByLine: [
              { code: 'raw = ["10", "25", "40", "5"]', meaning: "Raw string tokens (like CSV inputs or query parameters)." },
              { code: "nums = list(map(int, raw))", meaning: "Applies `int()` to every string lazily and materializes into a list." },
              { code: "big = list(filter(lambda x: x >= 20, nums))", meaning: "Keeps only numbers `>= 20` (`[25, 40]`)." },
              { code: "product = reduce(lambda a, b: a * b, big)", meaning: "Folds `[25, 40]` down to `25 * 40 = 1000`." },
            ],
            productionUseCase: {
              title: "Streaming ETL Pipelines & Merging Nested Configs",
              scenario:
                "Data ingestion scripts use `map(int, ...)` or `map(str.strip, lines)` to parse millions of CSV lines lazily without loading huge temporary lists into memory, and `reduce` to fold nested overrides or composed middleware.",
              snippet: `clean_ids = list(map(int, csv_row.split(",")))`,
            },
            commonMistakes: [
              {
                wrong: "Expecting `mapped = map(int, ['1', '2'])` to be subscriptable (`mapped[0]`)",
                right: "mapped = list(map(int, ['1', '2']))  # or use a comprehension",
                why: "`map` and `filter` return single-use lazy iterators in Python 3, not lists.",
              },
            ],
            miniTask:
              "Change the filter threshold `x >= 20` to `x >= 10` and check the updated `product`.",
            keyTakeaways: [
              "`map` & `filter` return lazy iterators (not lists) in Python 3.",
              "Pass existing functions cleanly like `list(map(int, ['1', '2']))`.",
              "`reduce` lives in `functools` (`from functools import reduce`).",
            ],
          },
          hinglish: {
            definition:
              "`map`, `filter`, aur `functools.reduce` functional helpers hain jo sequence ke items par function lagane, chhantne aur ek value mein jodne ke kaam aate hain.",
            whyCreated:
              "Bina temporary intermediate lists banaye streams ko lazy pipeline mein process aur transform karne ke liye functional programming se yeh tools liye gaye.",
            summary:
              "`map`, `filter`, aur `reduce` functional pipelines ke liye hain—aur jab lambda lamba lage to list comprehension zyada clean rehta hai.",
            humanGuide: [
              "`map(fn, seq)` har item par `fn` chalata hai aur `filter(fn, seq)` sirf `True` wale items rakhta hai. Python 3 mein dono lazy iterators dete hain, isliye result dekhne ke liye `list(...)` lagana padta hai.",
              "`functools.reduce` poori sequence ko jodkar ek single value bana deta hai (jaise sabka product nikalna).",
              "Pro tip: `map(int, ['10', '20'])` tab mast lagta hai jab function pehle se bana ho; warna `lambda` ke saath list comprehension `[x * 2 for x in nums]` zyada readable hota hai!",
            ],
            lineByLine: [
              { code: 'raw = ["10", "25", "40", "5"]', meaning: "Raw strings (jaise file/CSV ya API input se milti hain)." },
              { code: "nums = list(map(int, raw))", meaning: "Har element par `int` lagakar clean integer list banayi." },
              { code: "big = list(filter(lambda x: x >= 20, nums))", meaning: "Sirf `20` ya bade numbers (`[25, 40]`) chhaante." },
              { code: "product = reduce(lambda a, b: a * b, big)", meaning: "Dono ko multiply karke single value `1000` banayi." },
            ],
            productionUseCase: {
              title: "Lazy ETL Cleaning Pipelines & ID Parsing",
              scenario:
                "Data pipelines mein jab lakhon log lines ya comma-separated IDs parse karne hon, `map(str.strip, file)` aur `map(int, ...)` bina extra RAM kharch kiye stream process karte hain.",
              snippet: `clean_ids = list(map(int, csv_row.split(",")))`,
            },
            commonMistakes: [
              {
                wrong: "mapped = map(int, ['1', '2']); print(mapped[0])  # TypeError!",
                right: "mapped = list(map(int, ['1', '2']))  # ya `[int(x) for x in ...]`",
                why: "Python 3 mein `map()` aur `filter()` lazy iterator dete hain jisme `[0]` indexing nahi hoti.",
              },
            ],
            miniTask:
              "`x >= 20` ko `x >= 10` karke Run karo aur naya `product` dekho.",
            keyTakeaways: [
              "`map` aur `filter` Python 3 mein lazy iterators return karte hain.",
              "Built-in functions ke saath `map(int, tokens)` super clean hai.",
              "`reduce` `functools` module se import hota hai.",
            ],
          },
        },
        codeExample: `from functools import reduce\n\nraw = ["10", "25", "40", "5"]\nnums = list(map(int, raw))\nbig = list(filter(lambda x: x >= 20, nums))\nproduct = reduce(lambda a, b: a * b, big)\n\nprint("Parsed:", nums)\nprint("Filtered >= 20:", big)\nprint("Product:", product)`,
        quiz: {
          prompt: "Quick Check: `map` return type in Python 3",
          code: `res = map(lambda x: x + 1, [1, 2, 3])\nprint(type(res).__name__)`,
          options: [
            { id: "a", label: "list" },
            { id: "b", label: "map" },
            { id: "c", label: "tuple" },
            { id: "d", label: "set" },
          ],
          correctId: "b",
          explanationCorrect:
            "In Python 3, `map()` returns a lazy `map` iterator object, not a `list`—wrap in `list(res)` when you need a list.",
          explanationWrong:
            "Unlike Python 2, Python 3's `map()` returns a lazy `map` iterator.",
          explanationCorrectHinglish:
            "Bilkul sahi! Python 3 mein `map()` lazy `map` iterator deta hai (`list` nahi)—list banane ke liye `list(res)` karna padta hai.",
          explanationWrongHinglish:
            "Python 3 mein `map()` lazy `map` object deta hai, seedha `list` nahi!",
        },
      },
      {
        slug: "python-decorators-wrappers",
        title: "Inner Functions & Decorators (`@wraps`)",
        readTime: "7 min",
        difficulty: "Advanced",
        type: "Visualizer",
        visualizer: "decorator-flow",
        summary:
          "Wrap functions cleanly for logging, caching, retries, and auth guards using `@decorator` syntax and `functools.wraps`.",
        keyTakeaways: [
          "`@dec` above `def fn()` is shorthand for `fn = dec(fn)`.",
          "Always add `@functools.wraps(fn)` on your `wrapper` so metadata isn't lost.",
          "Decorators power FastAPI routes, Flask auth, `@lru_cache`, and `@pytest.mark`.",
        ],
        explain: {
          en: {
            definition:
              "A decorator (`@dec`) is a callable wrapper that takes a function and returns a new function extending its behavior without modifying the original source.",
            whyCreated:
              "Before decorators, cross-cutting logic like auth checks, caching, and timing had to be copy-pasted inside every route or function (`@login_required`, `@lru_cache`).",
            summary:
              "A decorator is a wrapper gift-box around a function—it lets you add timing, logging, or permission checks without modifying the function's core code.",
            humanGuide: [
              "Imagine you have 20 API endpoints and want request timing + auth checks on all of them. Copy-pasting `start = time.time()` into 20 functions is a maintenance nightmare! Instead, write ONE `@log_calls` decorator and place it above each function.",
              "Under the hood, `@log_calls` above `def add():` simply runs `add = log_calls(add)`. Always add `@functools.wraps(fn)` on `wrapper` so `fn.__name__` and docstrings stay intact in production logs and OpenAPI docs.",
            ],
            lineByLine: [
              { code: `def log_calls(fn):`, meaning: "Takes the target function `fn` as input and returns a wrapped version." },
              { code: `@functools.wraps(fn)`, meaning: "Copies `__name__` & `__doc__` from `fn` onto `wrapper`." },
              { code: `def wrapper(*args, **kwargs):`, meaning: "Accepts any positional or keyword arguments so it works with any function." },
              { code: `return wrapper`, meaning: "Replaces the original function name with `wrapper`." },
            ],
            productionUseCase: {
              title: "API Auth Guards, Rate Limits & Retries",
              scenario: "FastAPI, Flask, Django (`@login_required`), and `functools.lru_cache` all use decorators to attach auth, caching, and automatic retries around business functions.",
              snippet: `@require_auth\ndef get_invoices(user_id: int):\n    return db.fetch_invoices(user_id)`,
            },
            commonMistakes: [
              {
                wrong: `def wrapper(*args): fn(*args)  # forgot return!`,
                right: `def wrapper(*args, **kwargs): return fn(*args, **kwargs)`,
                why: "Forgetting `return` inside `wrapper` silently turns your decorated function's result into `None`!",
              },
            ],
            miniTask: "Write a second function `multiply(a, b)` decorated with `@log_calls` and call `multiply(6, 7)`.",
            keyTakeaways: [
              "`@dec` = `fn = dec(fn)` using closures.",
              "Accept `(*args, **kwargs)` in `wrapper` and return `fn(...)`.",
              "Always decorate `wrapper` with `@functools.wraps(fn)`.",
            ],
          },
          hinglish: {
            definition:
              "Decorator (`@dec`) ek wrapper function hota hai jo kisi doosre function ke asli code ko chhede bina uske aage-peeche extra behavior add kar deta hai.",
            whyCreated:
              "Auth checking, logging, ya caching jaisa common code har 50 API routes ke andar baar-baar likhne se bachne ke liye `@decorator` syntax banaya gaya.",
            summary:
              "Decorator ek gift-wrapper ki tarah function ke aage-peeche logging, timing, ya auth check jod deta hai—bina asli code chhede.",
            humanGuide: [
              "Socho 20 API handlers par auth check ya execution timer lagana hai. Har function mein code copy-paste karne ke bajaye ek `@log_calls` decorator likh kar upar chipka do!",
              "Andar se `@log_calls` bas `add = log_calls(add)` chalata hai. Production mein `wrapper` ke upar `@functools.wraps(fn)` lagana zaroori hai taaki function ka asli `__name__` aur docstring kharab na ho.",
            ],
            lineByLine: [
              { code: `def log_calls(fn):`, meaning: "Original function `fn` ko input leta hai aur wrapped function return karta hai." },
              { code: `@functools.wraps(fn)`, meaning: "Original `fn` ka naam aur docstring `wrapper` par copy karta hai." },
              { code: `def wrapper(*args, **kwargs):`, meaning: "Kisi bhi arguments wale function ko smoothly wrap karta hai." },
              { code: `return wrapper`, meaning: "Original function ko naye `wrapper` se replace karta hai." },
            ],
            productionUseCase: {
              title: "Django `@login_required`, `@lru_cache` & API Retries",
              scenario: "Real backends mein `@require_auth`, `@rate_limit`, aur `@retry(times=3)` jaise decorators API functions ke upar lagaye jate hain bina business logic gandi kiye.",
              snippet: `@require_auth\ndef get_invoices(user_id: int):\n    return db.fetch_invoices(user_id)`,
            },
            commonMistakes: [
              {
                wrong: `def wrapper(*args): fn(*args)  # return bhool gaye!`,
                right: `def wrapper(*args, **kwargs): return fn(*args, **kwargs)`,
                why: "`wrapper` ke andar `return` bhoolne par poora function `None` return karne lagta hai!",
              },
            ],
            miniTask: "Ek naya `multiply(a, b)` function banao, uske upar `@log_calls` lagao, aur `multiply(6, 7)` run karo.",
            keyTakeaways: [
              "`@dec` matlab `fn = dec(fn)`.",
              "`wrapper(*args, **kwargs)` mein `return fn(...)` zaroor likho.",
              "Metadata bachane ke liye `@functools.wraps(fn)` lagao.",
            ],
          },
        },
        codeExample: `import functools\n\ndef log_calls(fn):\n    @functools.wraps(fn)\n    def wrapper(*args, **kwargs):\n        print(f"[LOG] Calling {fn.__name__} with {args}")\n        result = fn(*args, **kwargs)\n        print(f"[LOG] {fn.__name__} returned {result}")\n        return result\n    return wrapper\n\n@log_calls\ndef add(a, b):\n    return a + b\n\nprint("Result:", add(3, 4))\nprint("Preserved name:", add.__name__)`,
        quiz: {
          prompt: "Quick Check: Why use `@functools.wraps(fn)`?",
          code: `def my_dec(fn):\n    def wrapper(*args, **kwargs):\n        return fn(*args, **kwargs)\n    return wrapper`,
          options: [
            { id: "a", label: "It makes the function run 2x faster" },
            {
              id: "b",
              label: "It preserves the original function's __name__ and docstring",
            },
            { id: "c", label: "It prevents TypeError on *args" },
            { id: "d", label: "It caches return values automatically" },
          ],
          correctId: "b",
          explanationCorrect:
            "`@functools.wraps(fn)` copies `__name__` and `__doc__` from `fn` onto `wrapper`.",
          explanationWrong:
            "Without `@wraps(fn)`, `fn.__name__` becomes `'wrapper'`.",
          explanationCorrectHinglish:
            "Bilkul sahi! `@functools.wraps(fn)` original function ka `__name__` aur `__doc__` bachata hai.",
          explanationWrongHinglish:
            "Bina `@wraps(fn)` ke `__name__` badal kar `'wrapper'` ho jata hai!",
        },
      },
      {
        slug: "python-call-stack-recursion",
        title: "Recursion & The Call Stack Visualizer",
        readTime: "8 min",
        difficulty: "Intermediate",
        type: "Visualizer",
        visualizer: "recursion-stack",
        summary:
          "Every recursive call adds a new frame on top of the stack until the base case triggers unwinding.",
        keyTakeaways: [
          "Always define a base case first to prevent `RecursionError`.",
          "Each frame stores its own local parameter values.",
          "Return values flow back down as frames pop.",
        ],
        explain: {
          en: {
            definition:
              "Recursion is when a function calls itself on a smaller subproblem until reaching a base case, tracked frame-by-frame on Python's LIFO Call Stack.",
            whyCreated:
              "Hierarchical structures like nested folders, trees, and JSON schemas have unknown depth—recursion traverses arbitrary depth naturally without manual stack queues.",
            summary:
              "Recursion isn't magic—Python just pauses each function call, stacks its frame on top of the previous one, and unwinds from the top once it hits the base case.",
            humanGuide: [
              "When `fact(4)` calls `fact(3)`, `fact(4)` freezes at `4 * ___` on the Call Stack and waits. Once `fact(1)` hits the base case and returns `1`, frames unwind in reverse LIFO order: `2 -> 6 -> 24`.",
            ],
            lineByLine: [
              { code: "def fact(n):", meaning: "Starts a function frame with its own local parameter `n`." },
              { code: "if n <= 1: return 1", meaning: "Base case that stops deeper recursion and begins unwinding." },
              { code: "return n * fact(n - 1)", meaning: "Pauses this frame until `fact(n - 1)` finishes, then multiplies." },
            ],
            productionUseCase: {
              title: "Nested JSON Parsing, AST Walkers & Folder Trees",
              scenario:
                "Whenever backend code walks arbitrary-depth directory trees, flattens nested comment threads (like Reddit/YouTube replies), or evaluates JSON schema rules, recursion expresses tree traversal in a few clean lines.",
              snippet: `def count_comments(node):\n    return 1 + sum(count_comments(c) for c in node["replies"])`,
            },
            commonMistakes: [
              {
                wrong: "Missing base case or recursing with negative input (`fact(-1)` -> stack overflow!)",
                right: "Guard cleanly with `if n <= 1: return 1` and validate inputs",
                why: "Python caps call stack depth (~1000 frames) and throws `RecursionError` if recursion never shrinks toward the base case.",
              },
            ],
            miniTask:
              "Change `fact(4)` to `fact(6)` (or add `print('entering', n)` before `return`) to trace every frame live.",
            keyTakeaways: [
              "Every call gets its own local variables on the stack.",
              "Base case prevents infinite `RecursionError`.",
              "Frames unwind Last-In, First-Out (LIFO).",
            ],
          },
          hinglish: {
            definition:
              "Recursion ek aisi technique hai jisme function khud ko chhoti problem par tab tak call karta hai jab tak base case na mile—har call Call Stack par save hoti hai.",
            whyCreated:
              "Folder trees, nested JSON comments, aur binary trees jaise data structures ki depth fixed nahi hoti, jinhe normal loop se traverse karna mushkil hota hai—wahan recursion kaam aata hai.",
            summary:
              "Recursion mein Python har function call ko pause karke stack par rakhta hai, aur base case milte hi upar se wapas solve karta hua neeche aata hai.",
            humanGuide: [
              "Jab `fact(4)` `fact(3)` ko bulata hai, woh `4 * ___` par pause hokar stack mein baith jata hai. `fact(1)` par base case `1` milte hi stack ulte order (LIFO) mein solve hokar `24` deta hai!",
            ],
            lineByLine: [
              { code: "def fact(n):", meaning: "Har call par stack ke upar naya local `n` frame banta hai." },
              { code: "if n <= 1: return 1", meaning: "Base case jo recursion ko rok kar wapas return shuru karta hai." },
              { code: "return n * fact(n - 1)", meaning: "Frame yahin pause hota hai jab tak `fact(n - 1)` jawab na laaye." },
            ],
            productionUseCase: {
              title: "Nested Comments & Directory Trees Traverse Karna",
              scenario:
                "Reddit/YouTube ke nested comment replies ginn-ne hon, nested JSON config flatten karni ho, ya compiler AST parse karna ho—wahan tree ki depth fixed nahi hoti, isliye recursion sabse clean solution hota hai.",
              snippet: `def count_comments(node):\n    return 1 + sum(count_comments(c) for c in node["replies"])`,
            },
            commonMistakes: [
              {
                wrong: "Base case bhool jana ya `fact(n)` ko bina chhota kiye call karna",
                right: "Hamesha `if n <= 1:` base case rakho aur input chhota (`n - 1`) karo",
                why: "Python mein ~1000 calls ke baad `RecursionError: maximum recursion depth exceeded` aa jata hai.",
              },
            ],
            miniTask:
              "`fact(4)` ke andar `print('call:', n)` add karke `fact(5)` Run karo aur stack trace dekho.",
            keyTakeaways: [
              "Har call ke paas apna alag `n` frame hota hai.",
              "Base case `RecursionError` rokta hai.",
              "Stack LIFO order mein unwind hota hai.",
            ],
          },
        },
        codeExample: `def fact(n):\n    if n <= 1:\n        return 1\n    return n * fact(n - 1)\n\nprint("4! =", fact(4))`,
        quiz: {
          prompt: "Quick Check: Max stack depth for fact(4)",
          code: `def fact(n):\n    if n <= 1:\n        return 1\n    return n * fact(n - 1)\n\nfact(4)`,
          options: [
            { id: "a", label: "2 frames" },
            { id: "b", label: "3 frames" },
            { id: "c", label: "4 frames" },
            { id: "d", label: "Infinite frames" },
          ],
          correctId: "c",
          explanationCorrect:
            "`fact(4) -> fact(3) -> fact(2) -> fact(1)` puts 4 frames on the stack.",
          explanationWrong:
            "Count all 4 active calls up to `fact(1)` = 4 frames.",
          explanationCorrectHinglish:
            "Bilkul sahi! Peak par stack mein 4 frames honge.",
          explanationWrongHinglish:
            "`fact(4)`, `fact(3)`, `fact(2)`, `fact(1)` = total 4 frames!",
        },
      },
    ],
  },
  {
    id: "py-data-structures",
    title: "Module 3: Strings, Data Structures & `collections`",
    description:
      "Strings, Lists & Slicing, Tuples & Sets, Dicts & Hashing, plus `Counter`, `deque`, `heapq`, `defaultdict`.",
    status: "in_progress",
    lessons: [
      {
        slug: "python-strings-methods",
        title: "Strings, Slicing & Essential Methods",
        readTime: "5 min",
        difficulty: "Beginner",
        type: "Interactive",
        summary:
          "Master immutable strings, `.strip()`, `.split()`, `.join()`, slicing `[::-1]`, and why `' '.join(parts)` beats `+=` in loops.",
        keyTakeaways: [
          "Strings are immutable sequences: `.upper()`, `.strip()`, and `.replace()` return NEW strings.",
          "Always join strings in loops using `''.join(list_of_parts)` (O(n)) instead of `s += part` (O(n²)).",
          "Reverse a string cleanly in one slice: `text[::-1]`.",
        ],
        explain: {
          en: {
            definition:
              "A Python `str` is an ordered immutable sequence of Unicode characters with built-in methods (`.strip()`, `.split()`, `.join()`) and slice notation (`[::-1]`).",
            whyCreated:
              "Making strings immutable keeps keys hashable and thread-safe, while rich stdlib methods handle text cleaning without slow regexes or manual loops.",
            summary:
              "Strings are immutable sequences of characters—treat `.split()`, `.strip()`, `.join()`, and `[::-1]` as your daily text-processing toolkit.",
            humanGuide: [
              "Because strings cannot be modified in place, calling `name.strip().lower()` never changes `name` unless you assign it back (`clean = name.strip().lower()`).",
              "When building a big string inside a loop of 10,000 items, doing `out += chunk` copies the entire string every step (O(n²))! Collect chunks in a list and run `''.join(chunks)` at the end for O(n) speed.",
            ],
            lineByLine: [
              { code: 'raw = "  python,django,fastapi  "', meaning: "Input string with leading/trailing spaces and comma-separated tokens." },
              { code: 'tags = [t.strip().upper() for t in raw.split(",")]', meaning: "Splits on `,`, trims outer spaces with `.strip()`, and uppercases each tag into a clean list." },
              { code: 'print("Joined:", " | ".join(tags))', meaning: "Reassembles the list into one string in fast O(n) time." },
              { code: 'print("Reversed:", "CodeVisual"[::-1])', meaning: "Uses step `-1` slicing to reverse characters cleanly." },
            ],
            productionUseCase: {
              title: "Log Sanitization, Email Normalization & CSV Building",
              scenario:
                "Signup APIs normalize emails with `email.strip().lower()` so `'User@Gmail.com '` matches `'user@gmail.com'`, while report exporters use `'\\n'.join(rows)` to generate huge CSV/HTML bodies in milliseconds.",
              snippet: `clean_email = req["email"].strip().lower()\ncsv_body = "\\n".join(",".join(map(str, r)) for r in rows)`,
            },
            commonMistakes: [
              {
                wrong: "for w in words: result += w + ','  # O(n^2) string copies!",
                right: "result = ','.join(words)  # single O(n) allocation",
                why: "Strings are immutable, so repeated `+=` inside loops reallocates and copies the whole string every iteration.",
              },
            ],
            miniTask:
              "Change separator `' | '` to `', '` and add `.replace('DJANGO', 'FLASK')` on the joined output.",
            keyTakeaways: [
              "String methods always return a new string.",
              "Use `.split()` to tokenize and `' '.join(words)` to reassemble.",
              "Avoid `+=` string concatenation inside large loops.",
            ],
          },
          hinglish: {
            definition:
              "Python `str` Unicode characters ka ek ordered immutable sequence hota hai jisme `.strip()`, `.split()`, `.join()` aur `[::-1]` slicing milti hai.",
            whyCreated:
              "String ko immutable rakhne se woh dictionary keys aur security checks mein safe rehti hai, aur built-in methods bina manual loops ke text clean karne ke liye banaye gaye.",
            summary:
              "Strings immutable hoti hain—`.strip()`, `.split()`, `.join()` aur `[::-1]` Python mein text handle karne ke sabse strong tools hain.",
            humanGuide: [
              "Kyunki string in-place change nahi hoti, `s.strip()` chalane par original `s` nahi badalta—naya result `s = s.strip()` mein save karna padta hai.",
              "Loop ke andar `out += word` karne par har baar nayi string copy hoti hai (slow O(n²)!). Isliye parts ko list mein daal kar end mein `' '.join(parts)` karo (fast O(n)!).",
            ],
            lineByLine: [
              { code: 'raw = "  python,django,fastapi  "', meaning: "Extra spaces aur commas wali raw input string." },
              { code: 'tags = [t.strip().upper() for t in raw.split(",")]', meaning: "Comma se tod kar har tag ke spaces hataye aur uppercase kiya." },
              { code: 'print("Joined:", " | ".join(tags))', meaning: "Saare clean tags ko O(n) speed mein `' | '` se joda." },
              { code: 'print("Reversed:", "CodeVisual"[::-1])', meaning: "`-1` step slice se string ulta kiya." },
            ],
            productionUseCase: {
              title: "Signup Email Clean Karna & Fast CSV Export",
              scenario:
                "Auth backends login/signup mein `email.strip().lower()` zaroor chalate hain taaki extra space ya Capital letter se duplicate accounts na banein, aur bulk exports mein `'\\n'.join(rows)` lagaya jata hai.",
              snippet: `clean_email = req["email"].strip().lower()\ncsv_body = "\\n".join(",".join(map(str, r)) for r in rows)`,
            },
            commonMistakes: [
              {
                wrong: "for w in words: out += w + ','  # slow O(n^2) copying!",
                right: "out = ','.join(words)  # fast O(n) single pass",
                why: "Har `+=` par purani poori string copy hoti hai—`.join()` ek baar mein poori memory allocate karta hai.",
              },
            ],
            miniTask:
              "`' | '` separator ko `', '` badal kar `.title()` method try karke Run karo.",
            keyTakeaways: [
              "String methods hamesha nayi string return karte hain.",
              "CSV/text todne ke liye `.split()`, jodne ke liye `.join()`.",
              "`s[::-1]` se string turant reverse ho jati hai.",
            ],
          },
        },
        codeExample: `raw = "  python,django,fastapi  "\ntags = [t.strip().upper() for t in raw.split(",")]\nprint("Tags:", tags)\nprint("Joined:", " | ".join(tags))\nprint("Reversed:", "CodeVisual"[::-1])`,
        quiz: {
          prompt: "Quick Check: String immutability with `.upper()`",
          code: `s = "hello"\ns.upper()\nprint(s)`,
          options: [
            { id: "a", label: "HELLO" },
            { id: "b", label: "hello" },
            { id: "c", label: "None" },
            { id: "d", label: "TypeError" },
          ],
          correctId: "b",
          explanationCorrect:
            "`.upper()` returns a new `'HELLO'` string, which wasn't saved back into `s`, so `s` stays `'hello'`.",
          explanationWrong:
            "Strings are immutable—calling `s.upper()` without `s = s.upper()` leaves `s` as `'hello'`.",
          explanationCorrectHinglish:
            "Bilkul sahi! `.upper()` nayi string deta hai—humne `s = s.upper()` save nahi kiya, isliye `s` `'hello'` hi print hoga.",
          explanationWrongHinglish:
            "String immutable hai! `s.upper()` original `s` ko nahi badalta, isliye `'hello'` hi print hoga.",
        },
      },
      {
        slug: "python-lists-slicing",
        title: "Python Lists, Memory References & Slicing",
        readTime: "6 min",
        difficulty: "Beginner",
        type: "Interactive",
        visualizer: "memory-slicing",
        summary:
          "Visualize why `b = a` shares the same list in memory while `c = a[1:3]` creates a new sliced copy — plus experiment with positive and negative indices live.",
        keyTakeaways: [
          "`b = a` copies the reference arrow, NOT the list elements.",
          "Slicing `a[start:stop:step]` always creates a new list object in memory.",
          "Negative indices count backwards from the end (`-1` is the last element).",
        ],
        explain: {
          en: {
            definition:
              "A Python `list` is a dynamic resizable array storing references to elements in order, while slicing (`a[start:stop:step]`) extracts a brand-new shallow copy list.",
            whyCreated:
              "Fixed C arrays cannot grow dynamically; Python `list` automatically resizes in the background while slicing lets you extract or clone subsets in one readable expression.",
            summary:
              "Writing `b = a` only gives a nickname to the same list, whereas slicing `a[1:3]` photocopies those elements into a brand-new list.",
            humanGuide: [
              "Beginners often try to back up a list with `b = a`. In Python, `b = a` only copies the reference arrow—so `b.append(40)` modifies `a` too!",
              "When you need an independent slice or copy, use slicing (`c = a[1:3]` or `c = a[:]`). Slicing allocates a brand-new list object in memory, leaving `a` untouched.",
            ],
            lineByLine: [
              { code: `b = a`, meaning: "Creates an alias—`a` and `b` point to the exact same list object." },
              { code: `b.append(40)`, meaning: "Mutates that shared list in place, so `a` sees `40` too." },
              { code: `c = a[1:3]`, meaning: "Creates a brand-new list copy containing indices `1` and `2` (`3` excluded)." },
            ],
            productionUseCase: {
              title: "API Pagination & Batch Chunking",
              scenario: "Backends slice results with `items[offset : offset + limit]` for API pagination and chunk 10,000 email notifications into batches of 500 before sending.",
              snippet: `page, limit = 2, 20\nbatch = records[(page - 1) * limit : page * limit]`,
            },
            commonMistakes: [
              {
                wrong: `backup = items  # mutating backup corrupts items!`,
                right: `backup = items.copy()  # or items[:]`,
                why: "Assigning `backup = items` shares the same list reference; `.copy()` or `[:]` creates a separate list.",
              },
            ],
            miniTask: "Print the last 2 elements of `a` using negative slicing (`a[-2:]`).",
            keyTakeaways: [
              "`b = a` = two names pointing to ONE list.",
              "`c = a[:]` or `a[1:3]` = a new shallow copy list.",
              "`start` is inclusive, `stop` is exclusive, `-1` is the last item.",
            ],
          },
          hinglish: {
            definition:
              "Python `list` ek dynamic resizable array hai jo object references order mein rakhta hai, aur slicing (`a[start:stop:step]`) uske hisse ki ek nayi copy list banata hai.",
            whyCreated:
              "C/Java ke fixed arrays ke muqable `list` apne aap size badha leti hai, aur slicing se pagination/batches nikalna bina extra `for` loop ke ek line mein ho jata hai.",
            summary:
              "`b = a` likhne se nayi list nahi banti—bas usi list ka nickname ban jata hai; lekin slicing `a[1:3]` ya `a[:]` hamesha ek nayi photocopy list banati hai.",
            humanGuide: [
              "Beginners aksar backup lene ke liye `b = a` likhte hain aur phir `b.append(40)` karne par `a` bhi badal jata hai—kyunki dono ek hi list ko point kar rahe hain!",
              "Alag list copy ke liye hamesha slicing (`a[1:3]` ya `a[:]`) ya `.copy()` use karo. Slicing memory mein bilkul naya list object banata hai.",
            ],
            lineByLine: [
              { code: `b = a`, meaning: "Nayi list nahi banti—`a` aur `b` dono same list par point karte hain." },
              { code: `b.append(40)`, meaning: "Shared list ke andar `40` add hota hai, isliye `a` mein bhi dikhta hai." },
              { code: `c = a[1:3]`, meaning: "Index `1` aur `2` ki bilkul nayi list copy memory mein banti hai." },
            ],
            productionUseCase: {
              title: "API Pagination & Bulk Batching",
              scenario: "REST APIs mein page-by-page data bhejne ke liye `records[offset : offset + limit]` aur 10,000 emails ko 500 ke batches mein todne ke liye slicing use hoti hai.",
              snippet: `page, limit = 2, 20\nbatch = records[(page - 1) * limit : page * limit]`,
            },
            commonMistakes: [
              {
                wrong: `backup = items  # backup edit karne par items kharab!`,
                right: `backup = items.copy()  # ya items[:]`,
                why: "`=` sirf reference copy karta hai; alag copy ke liye `.copy()` ya `[:]` lagao.",
              },
            ],
            miniTask: "Negative slicing (`a[-2:]`) se list `a` ke aakhri 2 elements print karke dekho.",
            keyTakeaways: [
              "`b = a` matlab ek hi list ke do naam.",
              "`a[1:3]` ya `a[:]` nayi list copy banata hai.",
              "`start` include, `stop` exclude, `-1` last element.",
            ],
          },
        },
        codeExample: `a = [10, 20, 30]\nb = a\nb.append(40)\nc = a[1:3]\nprint("a:", a)\nprint("b:", b)\nprint("c:", c)`,
        quiz: {
          prompt: "Quick Check: Predict the Output",
          code: `x = [10, 20, 30]\ny = x[:]        # slice copy!\ny.append(99)\nprint(x)`,
          options: [
            { id: "a", label: "[10, 20, 30]" },
            { id: "b", label: "[10, 20, 30, 99]" },
            { id: "c", label: "[99, 20, 30]" },
            { id: "d", label: "Raises TypeError" },
          ],
          correctId: "a",
          explanationCorrect:
            "`x[:]` creates a new sliced list in memory, leaving `x` unchanged.",
          explanationWrong:
            "`y = x[:]` makes a slice copy, so `x` stays `[10, 20, 30]`.",
          explanationCorrectHinglish:
            "Bilkul sahi! `x[:]` ne nayi list copy banayi, isliye `x` unchanged raha.",
          explanationWrongHinglish:
            "`y = x[:]` slicing copy hai, to `x` `[10, 20, 30]` hi rahega!",
        },
      },
      {
        slug: "python-tuples-sets",
        title: "Tuples, Unpacking & O(1) Set Operations",
        readTime: "5 min",
        difficulty: "Beginner",
        type: "Interactive",
        summary:
          "Use tuples for fixed records + clean unpacking, and use `set` for instant O(1) membership checks and deduplication.",
        keyTakeaways: [
          "Tuples (`(x, y)`) represent fixed records and support clean unpacking (`a, *rest = items`).",
          "Empty set is `set()`, NOT `{}` (`{}` creates an empty dict!).",
          "`x in my_set` is O(1) vs `x in my_list` which is O(n).",
        ],
        explain: {
          en: {
            definition:
              "A `tuple` is an immutable ordered sequence suited for fixed heterogeneous records, while a `set` is an unordered hash-backed collection storing strictly unique hashable items.",
            whyCreated:
              "Tuples protect fixed records and work as dict keys, while `set` removes O(n) duplicate/list-scan loops by giving O(1) membership and union/intersection math.",
            summary:
              "Tuples store fixed records with clean unpacking; sets provide instant O(1) uniqueness and membership checks.",
            humanGuide: [
              "Use tuples for fixed rows `(id, name)` and unpack with `first, *rest = row`. Use `set()` for deduplication and fast `in` checks.",
            ],
            lineByLine: [
              { code: 'record = ("Aarav", 92, 88, 95)', meaning: "Fixed immutable tuple holding a student's name and marks." },
              { code: "name, *marks = record", meaning: "Star unpacking puts the first item into `name` and remaining items into list `marks`." },
              { code: "a_tags & b_tags", meaning: "Set intersection (`&`) finds shared tags in O(min(len(a), len(b)))." },
              { code: "a_tags | b_tags", meaning: "Set union (`|`) merges all unique tags with zero duplicates." },
            ],
            productionUseCase: {
              title: "RBAC Permission Checks & Deduplicating Event IDs",
              scenario:
                "Auth middleware stores `user_roles` and `required_roles` as `set`s so permission checks (`bool(user_roles & required_roles)`) run in O(1)/O(k) instead of nested loops over lists, while Kafka consumers deduplicate event IDs using a `set`.",
              snippet: `has_access = bool(user_perms & {"admin", "editor"})`,
            },
            commonMistakes: [
              {
                wrong: "empty_set = {}  # creates an empty DICT, not a set! And `t = (5)` is an INT!",
                right: "empty_set = set()  # and single-element tuple: `t = (5,)`",
                why: "`{}` is always a `dict`, and parentheses without a trailing comma are just grouping (`(5) == 5`).",
              },
            ],
            miniTask:
              "Print `a_tags - b_tags` to find tags only in `a_tags` (set difference).",
            keyTakeaways: [
              "Unpacking `a, *rest = seq` keeps parsing clean.",
              "`set` gives O(1) membership checks.",
              "Always create an empty set with `set()`, not `{}`.",
            ],
          },
          hinglish: {
            definition:
              "`tuple` fixed records ke liye ek immutable ordered sequence hai, aur `set` hash table par bana unique items ka collection hai jo O(1) lookup deta hai.",
            whyCreated:
              "Fixed records ko accidental edit se bachane ke liye `tuple` bana, aur lists se duplicate hatane + O(n) search loops ko O(1) banane ke liye `set` banaya gaya.",
            summary:
              "Tuple fixed records aur unpacking ke liye, aur Set duplicate hatane + O(1) fast `in` check ke liye use hota hai.",
            humanGuide: [
              "Fixed records `(id, name)` ke liye tuple lo aur `a, *rest = seq` se unpack karo. Unique items aur fast search ke liye `set()` use karo (`{}` se empty dict banti hai!).",
            ],
            lineByLine: [
              { code: 'record = ("Aarav", 92, 88, 95)', meaning: "Student name aur marks ka fixed immutable tuple." },
              { code: "name, *marks = record", meaning: "Star unpacking se pehla item `name` mein aur baaki sab `marks` list mein aa gaye." },
              { code: "a_tags & b_tags", meaning: "Set intersection (`&`) se dono mein common tags turant nikle." },
              { code: "a_tags | b_tags", meaning: "Set union (`|`) se bina duplicate ke saare unique tags mile." },
            ],
            productionUseCase: {
              title: "User Permissions (RBAC) & Duplicate Event Hatana",
              scenario:
                "Backend auth systems mein `user_roles & required_roles` set intersection se millisecond mein check hota hai ki user ko admin access hai ya nahi—bina nested loops ke.",
              snippet: `has_access = bool(user_perms & {"admin", "editor"})`,
            },
            commonMistakes: [
              {
                wrong: "s = {}  # yeh DICT hai! Aur `t = (5)` INT hai, tuple nahi!",
                right: "s = set()  # aur 1-item tuple ke liye trailing comma: `t = (5,)`",
                why: "Khali `{}` hamesha `dict` banata hai aur 1-element tuple mein `,` zaroori hota hai.",
              },
            ],
            miniTask:
              "`print('Only A:', a_tags - b_tags)` add karke set difference output dekho.",
            keyTakeaways: [
              "Tuple unpacking se data parse karna aasan hota hai.",
              "`set` par `in` check O(1) hota hai.",
              "Empty set hamesha `set()` se banao.",
            ],
          },
        },
        codeExample: `record = ("Aarav", 92, 88, 95)\nname, *marks = record\nprint("Name:", name, "Marks:", marks)\n\na_tags = {"python", "api", "sql"}\nb_tags = {"sql", "docker"}\nprint("Common:", a_tags & b_tags)\nprint("All:", a_tags | b_tags)`,
        quiz: {
          prompt: "Quick Check: Type of `{}` in Python",
          code: `x = {}\nprint(type(x).__name__)`,
          options: [
            { id: "a", label: "set" },
            { id: "b", label: "dict" },
            { id: "c", label: "tuple" },
            { id: "d", label: "list" },
          ],
          correctId: "b",
          explanationCorrect: "Empty `{}` always creates a `dict`.",
          explanationWrong: "`{}` makes an empty `dict`; use `set()` for a set.",
          explanationCorrectHinglish: "Bilkul sahi! `{}` se `dict` banta hai.",
          explanationWrongHinglish: "`{}` se empty `dict` banta hai, `set()` se set!",
        },
      },
      {
        slug: "python-dicts-hashing",
        title: "Dictionaries & Hash Table Buckets",
        readTime: "7 min",
        difficulty: "Intermediate",
        type: "Visualizer",
        visualizer: "dict-hash",
        summary:
          "Look inside how a Python `dict` hashes keys into O(1) lookup slots.",
        keyTakeaways: [
          "Keys must be hashable (immutable).",
          "Lookup takes O(1) average time regardless of dictionary size.",
          "Use `.get(key, default)` to avoid `KeyError`.",
        ],
        explain: {
          en: {
            definition:
              "A Python `dict` is an insertion-ordered hash map mapping unique hashable keys to values in O(1) average time.",
            whyCreated:
              "Searching a list of 100,000 items linearly takes O(n) every time; hash maps were created to jump straight to any record by key (`user_id`, `email`) in constant O(1) time.",
            summary:
              "A Python `dict` turns your key straight into a locker slot using `hash(key)`—giving instant O(1) lookups.",
            humanGuide: [
              "Only immutable keys (`str`, `int`, `tuple`) are hashable—mutable lists cannot be dict keys because their hash would break if mutated.",
            ],
            lineByLine: [
              { code: 'scores = {"alice": 95, "bob": 88}', meaning: "Hashes keys `'alice'` and `'bob'` into internal hash table buckets." },
              { code: 'scores["charlie"] = 91', meaning: "Inserts `'charlie'` in O(1) average time." },
              { code: 'scores.get("zoya", 0)', meaning: "Safely returns fallback `0` when `'zoya'` is absent instead of crashing with `KeyError`." },
            ],
            productionUseCase: {
              title: "In-Memory Caching, Config Routing & O(1) Joins",
              scenario:
                "Instead of scanning a 50,000-user list in O(n) for every order, backends index users once into `users_by_id = {u['id']: u for u in users}` so every lookup takes O(1) microseconds.",
              snippet: `users_by_id = {u["id"]: u for u in db_users}\nowner = users_by_id.get(order["user_id"])`,
            },
            commonMistakes: [
              {
                wrong: "city = user['address']['city']  # crashes with KeyError if missing!",
                right: "city = user.get('address', {}).get('city', 'Unknown')",
                why: "Direct `[]` access throws `KeyError` on missing optional JSON fields; chaining `.get()` keeps API handlers safe.",
              },
            ],
            miniTask:
              "Try `scores.setdefault('diya', 80)` and loop `for name, score in scores.items(): print(name, score)`.",
            keyTakeaways: [
              "Hashing gives O(1) average lookup.",
              "Keys must be immutable.",
              "Use `.get(key, default)` safely.",
            ],
          },
          hinglish: {
            definition:
              "Python `dict` ek hash table (key-value map) hai jo har hashable key ko uski value se jodti hai aur average O(1) instant lookup deti hai.",
            whyCreated:
              "1 lakh items ki list mein ek record dhoondhne mein O(n) loop lagta hai—hash table (`dict`) isliye bani taaki key dete hi turant O(1) mein value mil jaye.",
            summary:
              "Dictionary key par hash function lagakar seedha uska locker slot nikal leti hai—isliye lookup O(1) instant hota hai.",
            humanGuide: [
              "Sirf immutable keys (`str`, `int`, `tuple`) hashable hoti hain; `list` key nahi ban sakti.",
            ],
            lineByLine: [
              { code: 'scores = {"alice": 95, "bob": 88}', meaning: "Keys ko hash table buckets mein store kiya." },
              { code: 'scores["charlie"] = 91', meaning: "O(1) time mein nayi entry insert ki." },
              { code: 'scores.get("zoya", 0)', meaning: "Key na hone par `KeyError` crash ke bajaye safely `0` return kiya." },
            ],
            productionUseCase: {
              title: "O(1) User Lookup & Fast API Caching",
              scenario:
                "50,000 users ki list mein baar-baar linear search karne ke bajaye backend pehle `{u['id']: u for u in users}` dict bana leta hai, jisse har order ke liye owner O(1) mein mil jata hai.",
              snippet: `users_by_id = {u["id"]: u for u in db_users}\nowner = users_by_id.get(order["user_id"])`,
            },
            commonMistakes: [
              {
                wrong: "city = payload['address']['city']  # missing field par KeyError crash!",
                right: "city = payload.get('address', {}).get('city', 'Unknown')",
                why: "External webhooks ya JSON mein optional keys gayab ho sakti hain—hamesha `.get()` chain lagao.",
              },
            ],
            miniTask:
              "`scores.items()` par loop chalakar sabhi student scores print karke dekho.",
            keyTakeaways: [
              "O(1) fast lookup via hashing.",
              "Key immutable honi chahiye.",
              "Safe lookup ke liye `.get()` lagao.",
            ],
          },
        },
        codeExample: `scores = {"alice": 95, "bob": 88}\nscores["charlie"] = 91\nprint("Alice:", scores.get("alice"))\nprint("Missing:", scores.get("zoya", 0))`,
        quiz: {
          prompt: "Quick Check: Which key is valid in a Python dict?",
          code: `d = {}\n# Which assignment works without TypeError?`,
          options: [
            { id: "a", label: "d[[1, 2]] = 'list'" },
            { id: "b", label: "d[(1, 2)] = 'tuple'" },
            { id: "c", label: "d[{1, 2}] = 'set'" },
            { id: "d", label: "d[{'a': 1}] = 'dict'" },
          ],
          correctId: "b",
          explanationCorrect:
            "Tuples of immutable items are hashable; lists, sets, and dicts are not.",
          explanationWrong: "Only `(1, 2)` is immutable and hashable.",
          explanationCorrectHinglish:
            "Bilkul sahi! `(1, 2)` tuple hashable hai.",
          explanationWrongHinglish: "Sirf `(1, 2)` tuple immutable aur hashable hai!",
        },
      },
      {
        slug: "python-collections-heapq-deque",
        title: "`collections` (`Counter`, `deque`, `defaultdict`) & `heapq`",
        readTime: "7 min",
        difficulty: "Intermediate",
        type: "Interactive",
        summary:
          "Stop writing boilerplate frequency loops or slow `list.pop(0)`—use `Counter`, `defaultdict`, `deque` (O(1) queue), and `heapq` (Priority Queue).",
        keyTakeaways: [
          "`Counter(items)` counts frequencies in 1 line and has `.most_common(k)`.",
          "`deque` gives O(1) `.append()` and `.popleft()` (whereas `list.pop(0)` is O(n)!).",
          "`heapq` gives an O(log n) min-heap priority queue (negate values for max-heap).",
        ],
        explain: {
          en: {
            definition:
              "`collections` (`Counter`, `deque`, `defaultdict`) and `heapq` are Python's specialized C-optimized container structures for counting, O(1) queues, grouping, and priority heaps.",
            whyCreated:
              "Plain `list` and `dict` require slow workarounds like `list.pop(0)` (O(n)) or verbose missing-key `if` checks—these stdlib structures solve common production & DSA bottlenecks cleanly.",
            summary:
              "Python's built-in `collections` and `heapq` modules are pure gold for both production backends and DSA interviews.",
            humanGuide: [
              "Never write `if k not in counts: counts[k] = 0; counts[k] += 1`! Use `Counter(items)` for frequency maps, or `defaultdict(list)` when grouping items by key.",
              "Need a Queue (for BFS or task queues)? `list.pop(0)` shifts every item left in O(n) time—instead use `collections.deque`, whose `.popleft()` runs in O(1)!",
              "Need Top-K items or Dijkstra's shortest path? `heapq.heappush` / `heappop` gives you a blazing-fast min-heap right out of the standard library.",
            ],
            lineByLine: [
              { code: "Counter(words).most_common(2)", meaning: "Counts every word frequency and returns the top 2 pairs in 1 line." },
              { code: "groups = defaultdict(list)", meaning: "Auto-creates an empty `[]` on first access of a new key like `'dev'`." },
              { code: "q.popleft()", meaning: "Removes from the front of the `deque` in true O(1) time." },
              { code: "heapq.heapify(h); heapq.heappop(h)", meaning: "Reorders `h` into a binary min-heap in O(n) and pops the smallest element in O(log n)." },
            ],
            productionUseCase: {
              title: "Rate Limiting Windows, Log Analytics & Job Priority Queues",
              scenario:
                "API gateways store recent request timestamps in a `deque` (sliding-window rate limiter), analytics dashboards compute Top-K trending hashtags with `Counter` / `heapq.nlargest`, and task schedulers pick urgent jobs with `heapq`.",
              snippet: `top_errors = Counter(err_codes).most_common(5)`,
            },
            commonMistakes: [
              {
                wrong: "Using `list.pop(0)` inside a BFS / worker queue",
                right: "Use `collections.deque` and `.popleft()`",
                why: "`list.pop(0)` moves all remaining elements left on every pop (O(n)); `deque.popleft()` is O(1).",
              },
            ],
            miniTask:
              "Push `0` into `h` using `heapq.heappush(h, 0)` before calling `heapq.heappop(h)`.",
            keyTakeaways: [
              "`Counter` + `.most_common(k)` solves top-k frequency problems instantly.",
              "Always use `deque.popleft()` instead of `list.pop(0)` for queues.",
              "`defaultdict(list)` eliminates missing-key boilerplate when grouping.",
            ],
          },
          hinglish: {
            definition:
              "`collections` (`Counter`, `deque`, `defaultdict`) aur `heapq` Python ke built-in high-speed structures hain jo counting, O(1) queue, auto-grouping aur priority heap ke liye use hote hain.",
            whyCreated:
              "Normal `list.pop(0)` O(n) slow hota hai aur `dict` mein baar-baar missing key check likhna padta hai—yeh stdlib structures production aur DSA dono ko fast aur short banane ke liye bane.",
            summary:
              "`Counter`, `defaultdict`, `deque`, aur `heapq` Python ki built-in superpowers hain—DSA interviews aur production dono mein code chhota aur fast banati hain.",
            humanGuide: [
              "Frequency count karne ke liye lambi `if key in d:` loop mat likho—bas `Counter(words)` likho aur `.most_common(2)` se top items nikal lo! Grouping ke liye `defaultdict(list)` use karo.",
              "BFS ya Queue banana ho to `list.pop(0)` mat karo (kyunki woh O(n) slow hota hai)—`collections.deque` lo jiska `.popleft()` O(1) mein chalta hai!",
              "Aur Priority Queue / Top-K problems ke liye `heapq` min-heap built-in milta hai (max-heap ke liye numbers ko `-x` karke daalte hain).",
            ],
            lineByLine: [
              { code: "Counter(words).most_common(2)", meaning: "1 line mein saare words count karke top 2 frequent tags nikale." },
              { code: "groups = defaultdict(list)", meaning: "Nayi key milte hi khud `[]` banakar `.append()` karne deta hai." },
              { code: "q.popleft()", meaning: "`deque` ke front se fast O(1) removal." },
              { code: "heapq.heapify(h); heapq.heappop(h)", meaning: "List ko min-heap mein badal kar sabse chhota item O(log n) mein nikala." },
            ],
            productionUseCase: {
              title: "Trending Hashtags, Rate Limiters & Priority Workers",
              scenario:
                "Backend systems `Counter` se top API errors nikalte hain, `deque(maxlen=100)` se sliding-window rate limiter chalate hain, aur `heapq` se urgent email/payment jobs pehle run karte hain.",
              snippet: `top_errors = Counter(err_codes).most_common(5)`,
            },
            commonMistakes: [
              {
                wrong: "Queue ke liye `items.pop(0)` use karna",
                right: "`collections.deque` aur `.popleft()` use karo",
                why: "`list.pop(0)` har baar poora array shift karta hai (O(n)), jisse bada queue slow ho jata hai.",
              },
            ],
            miniTask:
              "`heapq.heappop(h)` se pehle `heapq.heappush(h, 0)` karke dekho kaunsa number pop hota hai.",
            keyTakeaways: [
              "`Counter` se 1 line mein frequency map aur `.most_common(k)` milta hai.",
              "Queue ke liye hamesha `deque.popleft()` (O(1)) use karo.",
              "Min-heap / Priority Queue ke liye `heapq` standard library mein hai.",
            ],
          },
        },
        codeExample: `from collections import Counter, defaultdict, deque\nimport heapq\n\nwords = ["py", "js", "py", "sql", "py", "js"]\nprint("Top 2:", Counter(words).most_common(2))\n\ngroups = defaultdict(list)\nfor role, name in [("dev", "Aarav"), ("qa", "Meera"), ("dev", "Kabir")]:\n    groups[role].append(name)\nprint("Grouped:", dict(groups))\n\nq = deque(["task1", "task2"])\nprint("Deque popleft:", q.popleft())\n\nh = [5, 1, 8, 3]\nheapq.heapify(h)\nprint("Min heap pop:", heapq.heappop(h))`,
        quiz: {
          prompt: "Quick Check: Fast O(1) queue pop from left",
          code: `# Which removes the front element in O(1) time?`,
          options: [
            { id: "a", label: "my_list.pop(0)" },
            { id: "b", label: "my_deque.popleft()" },
            { id: "c", label: "my_list.remove(my_list[0])" },
            { id: "d", label: "sorted(my_list)[0]" },
          ],
          correctId: "b",
          explanationCorrect:
            "`collections.deque` is implemented as a doubly-linked block list, making `.popleft()` O(1), whereas `list.pop(0)` shifts all elements in O(n).",
          explanationWrong:
            "`list.pop(0)` takes O(n) time; `deque.popleft()` takes O(1) time.",
          explanationCorrectHinglish:
            "Bilkul sahi! `deque.popleft()` O(1) mein front item nikalta hai, jabki `list.pop(0)` O(n) leta hai!",
          explanationWrongHinglish:
            "`list.pop(0)` saare elements ko shift karta hai (O(n))—fast O(1) ke liye `deque.popleft()` use hota hai!",
        },
      },
    ],
  },
  {
    id: "py-oop-iterators",
    title: "Module 4: OOP Concepts, `@dataclass` & Generators",
    description:
      "Classes, Constructors, `self`, Inheritance, Polymorphism, Encapsulation, Abstraction (`ABC`), and Generators.",
    status: "upcoming",
    lessons: [
      {
        slug: "python-oop-classes-self",
        title: "Classes, Objects, Constructors & `self`",
        readTime: "6 min",
        difficulty: "Intermediate",
        type: "Visualizer",
        visualizer: "oop-memory",
        summary:
          "Understand what `self` actually is, how `__init__` initializes instance state, and the danger of mutable class attributes.",
        keyTakeaways: [
          "`self` is simply the current object instance passed automatically as the first argument.",
          "Instance attributes (`self.name`) belong to one object; class attributes are shared.",
          "Never store a mutable `[]` as a class attribute unless you truly want every object to share it.",
        ],
        explain: {
          en: {
            definition:
              "A `class` is a template grouping data (attributes) and behavior (methods), `__init__` initializes each new instance object, and `self` references that specific instance.",
            whyCreated:
              "Passing dozens of disconnected dicts and helper functions around huge programs breaks down as apps scale—OOP bundles related state and rules safely into coherent entities.",
            summary:
              "A `class` is an architectural blueprint, an instance is a real house built from it, and `self` just means 'this specific house right here'.",
            humanGuide: [
              "When you create `acc = BankAccount('Aarav', 500)`, Python calls `BankAccount.__init__(acc, 'Aarav', 500)`—so `self` is simply the object `acc` being built.",
              "Always store per-object state on `self.attr` inside `__init__`, never as a mutable list/dict directly on the class body (or every user will share the same list!).",
            ],
            lineByLine: [
              { code: `def __init__(self, owner, balance=0):`, meaning: "Constructor runs automatically when creating a new `BankAccount(...)`." },
              { code: `self._balance = balance`, meaning: "Attaches private-convention balance to this specific account instance." },
              { code: `@property def balance(self):`, meaning: "Exposes read-only `.balance` access while keeping `_balance` protected." },
            ],
            productionUseCase: {
              title: "Service Clients & Domain Entities",
              scenario: "Production services wrap database pools, Stripe clients, and domain models (Orders, Accounts, Users) in classes so state + validation live cleanly in one place.",
              snippet: `class RateLimiter:\n    def __init__(self, max_rpm: int):\n        self.max_rpm = max_rpm\n        self._hits = {}`,
            },
            commonMistakes: [
              {
                wrong: `class User:\n    roles = []  # shared by ALL users!`,
                right: `class User:\n    def __init__(self):\n        self.roles = []`,
                why: "Mutable class attributes are shared across every instance in memory; always initialize lists/dicts inside `__init__`.",
              },
            ],
            miniTask: "Add a `withdraw(self, amount)` method that raises `ValueError` if `amount > self._balance`.",
            keyTakeaways: [
              "`self` = the specific object calling the method.",
              "Per-object data always belongs on `self.<attr>` inside `__init__`.",
              "Use `@property` for clean attribute validation.",
            ],
          },
          hinglish: {
            definition:
              "`class` ek blueprint hai jo data (attributes) aur actions (methods) ko saath rakhta hai, `__init__` naya object setup karta hai, aur `self` usi object ko point karta hai.",
            whyCreated:
              "Bade projects mein alag-alag dicts aur 50 functions bikhre rakhne se bugs badhte hain—OOP state aur validation logic ko ek saaf unit (`BankAccount`, `Order`) mein bandhne ke liye bana.",
            summary:
              "`class` ek ghar ka naksha hai, object asli ghar hai, aur `self` matlab 'yeh wala specific object'.",
            humanGuide: [
              "Jab aap `acc = BankAccount('Aarav')` banate ho, Python andar se `BankAccount.__init__(acc, 'Aarav')` chalata hai—`self` wahi `acc` object hai.",
              "Har object ka apna data hamesha `__init__` ke andar `self.attr` par rakho; class ke upar seedha `roles = []` mat likho warna saare users ki roles list mix ho jayegi!",
            ],
            lineByLine: [
              { code: `def __init__(self, owner, balance=0):`, meaning: "Naya object bante hi constructor khud run hota hai." },
              { code: `self._balance = balance`, meaning: "Is specific account ka balance `self` par save karta hai." },
              { code: `@property def balance(self):`, meaning: "`acc.balance` padhne deta hai bina bahar se seedha overwrite allow kiye." },
            ],
            productionUseCase: {
              title: "Service Clients & Domain Models",
              scenario: "Company codebases mein DB connections, Payment clients, aur `BankAccount`/`Order` models classes mein rakhe jate hain taaki state aur validation ek jagah rahe.",
              snippet: `class RateLimiter:\n    def __init__(self, max_rpm: int):\n        self.max_rpm = max_rpm\n        self._hits = {}`,
            },
            commonMistakes: [
              {
                wrong: `class User:\n    roles = []  # saare users share karenge!`,
                right: `class User:\n    def __init__(self):\n        self.roles = []`,
                why: "Class level par mutable `[]` sabhi objects mein share ho jata hai—hamesha `__init__` mein `self.roles = []` likho.",
              },
            ],
            miniTask: "`BankAccount` mein ek `withdraw(self, amount)` method add karo jo balance kam hone par `ValueError` raise kare.",
            keyTakeaways: [
              "`self` current object ka reference hai.",
              "Lists/dicts `__init__` mein `self.attr` par banao.",
              "Validation ke liye `@property` use karo.",
            ],
          },
        },
        codeExample: `class BankAccount:\n    bank_name = "CodeVisual Bank"\n\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self._balance = balance\n\n    def deposit(self, amount):\n        if amount <= 0:\n            raise ValueError("Amount must be positive")\n        self._balance += amount\n\n    @property\n    def balance(self):\n        return self._balance\n\nacc = BankAccount("Aarav", 500)\nacc.deposit(250)\nprint(acc.owner, "Balance:", acc.balance)`,
        quiz: {
          prompt: "Quick Check: Class vs Instance attribute",
          code: `class Team:\n    members = []\n\nt1 = Team()\nt2 = Team()\nt1.members.append("Aarav")\nprint(t2.members)`,
          options: [
            { id: "a", label: "[]" },
            { id: "b", label: '["Aarav"]' },
            { id: "c", label: "AttributeError" },
            { id: "d", label: "None" },
          ],
          correctId: "b",
          explanationCorrect:
            "`members` is a shared class attribute, so appending via `t1` affects `t2` too!",
          explanationWrong:
            "`members = []` is on the class, so `t1` and `t2` share one list.",
          explanationCorrectHinglish:
            "Bilkul sahi! `members` shared class attribute hai, to `t2.members` mein bhi `'Aarav'` dikhega!",
          explanationWrongHinglish:
            "`members = []` `__init__` mein nahi hai—dono objects ek hi list share karte hain!",
        },
      },
      {
        slug: "python-inheritance-dunders",
        title: "Inheritance, Polymorphism, `super()` & `@dataclass`",
        readTime: "7 min",
        difficulty: "Intermediate",
        type: "Interactive",
        summary:
          "Eliminate boilerplate with `@dataclass`, customize `+`, `==`, and `len()` via dunder methods, and extend behavior cleanly with `super()`.",
        keyTakeaways: [
          "`__repr__` / `__str__` make debugging and logs human-readable.",
          "`@dataclass` auto-generates `__init__`, `__repr__`, and `__eq__` cleanly.",
          "Polymorphism lets different subclasses share one clean interface method.",
        ],
        explain: {
          en: {
            definition:
              "Inheritance lets subclasses extend parent behavior (`super()`), polymorphism unifies calls across types, dunders integrate with Python operators, and `@dataclass` auto-generates model boilerplate.",
            whyCreated:
              "Rewriting identical `__init__`, `__repr__`, and `__eq__` across dozens of domain models wastes time and causes inconsistencies—inheritance and `@dataclass` eliminate that duplication.",
            summary:
              "Production Python uses `@dataclass` for clean data models, dunder methods (`__repr__`, `__eq__`) for built-in syntax support, and `super()` for safe inheritance.",
            humanGuide: [
              "`@dataclass` writes `__init__`, `__repr__`, and `__eq__` automatically. When subclassing, always call `super().__init__(...)` so parent setup runs cleanly.",
            ],
            lineByLine: [
              { code: "@dataclass", meaning: "Decorator that auto-generates `__init__`, `__repr__`, and value-based `__eq__`." },
              { code: "tags: list[str] = field(default_factory=list)", meaning: "Gives every `Product` instance its own separate default empty list." },
              { code: "print(p1)", meaning: "Calls the generated `__repr__` so logs print `Product(name='Keyboard', ...)` cleanly." },
              { code: "print(p1 == p2)", meaning: "Compares values (`True`) instead of memory pointers (`False` in plain classes)." },
            ],
            productionUseCase: {
              title: "Typed Event DTOs & Domain Entities",
              scenario:
                "Modern microservices pass typed `@dataclass(frozen=True)` event objects (like `OrderCreatedEvent`) between Kafka queues and service handlers so logs are readable (`__repr__`) and objects are cleanly comparable.",
              snippet: `@dataclass(frozen=True)\nclass OrderEvent:\n    order_id: str\n    amount_inr: float`,
            },
            commonMistakes: [
              {
                wrong: "Writing `tags: list = []` directly inside a `@dataclass`",
                right: "Use `tags: list[str] = field(default_factory=list)`",
                why: "Python raises `ValueError: mutable default <class 'list'>` to save you from accidental cross-instance sharing.",
              },
            ],
            miniTask:
              "Create a subclass `DigitalProduct(Product)` adding `file_size_mb: float = 0.0` or add a second `Product` with different price and compare `p1 == p2`.",
            keyTakeaways: [
              "`@dataclass` cuts boilerplate.",
              "Dunder methods integrate objects with `print()` and `==`.",
              "Use `super()` when extending parent classes.",
            ],
          },
          hinglish: {
            definition:
              "Inheritance parent logic reuse karta hai (`super()`), dunder methods operators (`==`, `print`) jodte hain, aur `@dataclass` `__init__`/`__repr__`/`__eq__` khud generate karta hai.",
            whyCreated:
              "Har data class mein baar-baar same `__init__` aur `__repr__` likhna boring aur error-prone tha—isliye Python 3.7 mein `@dataclass` aur clean dunder protocols banaye gaye.",
            summary:
              "Production Python mein data models ke liye `@dataclass`, clean debugging ke liye dunder methods (`__repr__`), aur inheritance mein `super()` use karte hain.",
            humanGuide: [
              "`@dataclass` khud `__init__`, `__repr__` aur `__eq__` bana deta hai. Subclass mein parent call karne ke liye hamesha `super()` lagao.",
            ],
            lineByLine: [
              { code: "@dataclass", meaning: "Khud `__init__`, `__repr__` aur value-comparison `__eq__` generate kar deta hai." },
              { code: "tags: list[str] = field(default_factory=list)", meaning: "Har object ko apni alag empty list dene ka safe tarika." },
              { code: "print(p1)", meaning: "Readable `__repr__` string print hoti hai (`<__main__.Product object at 0x...>` nahi!)." },
              { code: "print(p1 == p2)", meaning: "Dono objects ke fields match hone par `True` deta hai." },
            ],
            productionUseCase: {
              title: "Clean Microservice Events & API DTOs",
              scenario:
                "Microservices aur workers mein events pass karne ke liye `@dataclass(frozen=True)` objects bante hain taaki debugging logs readable rahein aur fields accidentally modify na hon.",
              snippet: `@dataclass(frozen=True)\nclass OrderEvent:\n    order_id: str\n    amount_inr: float`,
            },
            commonMistakes: [
              {
                wrong: "@dataclass ke andar seedha `tags: list = []` likhna",
                right: "`tags: list[str] = field(default_factory=list)` use karo",
                why: "Python khud `ValueError` dekar aapko shared mutable bug se bachata hai.",
              },
            ],
            miniTask:
              "`p2` ka `price` badal kar Run karo aur dekho `p1 == p2` ab `False` aata hai.",
            keyTakeaways: [
              "`@dataclass` boilerplate khatam karta hai.",
              "Dunder methods objects ko Python syntax se jodte hain.",
              "Inheritance mein hamesha `super()` use karo.",
            ],
          },
        },
        codeExample: `from dataclasses import dataclass, field\n\n@dataclass\nclass Product:\n    name: str\n    price: float\n    tags: list[str] = field(default_factory=list)\n\np1 = Product("Keyboard", 2499.0, ["tech"])\np2 = Product("Keyboard", 2499.0, ["tech"])\nprint(p1)\nprint("Equal by value:", p1 == p2)`,
        quiz: {
          prompt: "Quick Check: Mutable list inside `@dataclass`",
          code: `@dataclass\nclass Cart:\n    # How to safely give each Cart its own empty list?`,
          options: [
            { id: "a", label: "items: list = []" },
            { id: "b", label: "items: list = field(default_factory=list)" },
            { id: "c", label: "items: list = list()" },
            { id: "d", label: "items: list = None()" },
          ],
          correctId: "b",
          explanationCorrect:
            "`@dataclass` requires `field(default_factory=list)` so every instance gets a fresh list!",
          explanationWrong:
            "Use `field(default_factory=list)` in dataclasses.",
          explanationCorrectHinglish:
            "Bilkul sahi! `field(default_factory=list)` har instance ke liye nayi list banata hai!",
          explanationWrongHinglish:
            "Dataclass mein `field(default_factory=list)` lagana zaroori hota hai!",
        },
      },
      {
        slug: "python-encapsulation-abstraction",
        title: "Encapsulation, Abstraction (`ABC`) & Banking System",
        readTime: "6 min",
        difficulty: "Intermediate",
        type: "Interactive",
        summary:
          "Enforce clean contracts across teams using Abstract Base Classes (`ABC`), `@abstractmethod`, and encapsulated state.",
        keyTakeaways: [
          "Encapsulation hides internal state (`_balance`) behind validated methods/properties.",
          "Abstraction (`ABC` + `@abstractmethod`) defines a strict contract subclasses must implement.",
          "Trying to instantiate an abstract class directly raises `TypeError`.",
        ],
        explain: {
          en: {
            definition:
              "Encapsulation protects internal object state behind validated methods, while Abstraction (`ABC` + `@abstractmethod`) enforces required method contracts across subclasses.",
            whyCreated:
              "Direct unrestricted field access lets invalid state slip in (`balance = -500`), and missing interfaces break plugin swaps (`UPIPayment` vs `CardPayment`); OOP guards both at design time.",
            summary:
              "Encapsulation protects object invariants from invalid direct edits; Abstraction (`ABC`) ensures every plugin or payment gateway implements required methods.",
            humanGuide: [
              "Think of a car dashboard: you press the brake pedal (public method) rather than grabbing the hydraulic valve directly (encapsulation). Python signals internal attributes with a single underscore `_balance` and validates changes via methods or `@property`.",
              "Abstraction (`from abc import ABC, abstractmethod`) lets you define an interface like `PaymentGateway` with `@abstractmethod def pay(amount)`. If a teammate creates `UPIPayment` and forgets `pay()`, Python catches it immediately at instantiation time!",
            ],
            lineByLine: [
              { code: "class PaymentGateway(ABC):", meaning: "Abstract base contract that cannot be instantiated directly." },
              { code: "@abstractmethod def pay(self, amount: float):", meaning: "Forces every subclass to implement `pay()`." },
              { code: "if amount > self._balance: raise ValueError(...)", meaning: "Encapsulation guards the internal `_balance` against negative balances." },
              { code: "w.checkout(350, UPIPayment())", meaning: "Polymorphism: `checkout` works with any `PaymentGateway` subclass." },
            ],
            productionUseCase: {
              title: "Multi-Gateway Payments (Razorpay / Stripe) & Storage Drivers",
              scenario:
                "Production apps define an abstract `StorageBackend` or `PaymentGateway` (`ABC`), then swap `LocalStorage` in dev and `S3Storage` in production—or Razorpay vs Stripe—without changing a single line of checkout logic.",
              snippet: `class StorageBackend(ABC):\n    @abstractmethod\n    def upload(self, key: str, data: bytes) -> str: ...`,
            },
            commonMistakes: [
              {
                wrong: "Calling `gateway = PaymentGateway()` directly or modifying `w._balance = -500`",
                right: "Instantiate concrete subclasses (`UPIPayment()`) and expose validated public methods",
                why: "Instantiating an abstract class raises `TypeError`, and bypassing public methods breaks invariants.",
              },
            ],
            miniTask:
              "Add a `CardPayment(PaymentGateway)` class and pay ₹200 with it using the same `w.checkout(...)` method!",
            keyTakeaways: [
              "Keep invariants safe behind methods rather than allowing arbitrary field edits.",
              "`ABC` + `@abstractmethod` prevents incomplete subclasses from being instantiated.",
              "Great for pluggable services (Stripe, Razorpay, LocalStorage, Postgres).",
            ],
          },
          hinglish: {
            definition:
              "Encapsulation andar ke data (`_balance`) ko validation ke peeche safe rakhta hai, aur Abstraction (`ABC`) subclasses par zaroori methods implement karne ka rule lagata hai.",
            whyCreated:
              "Agar koi bahar se direct `balance = -500` kar de ya team mein payment gateway class `pay()` method likhna bhool jaye, to production crash ho sakta hai—ise rokne ke liye dono concepts bane.",
            summary:
              "Encapsulation object ke andar ke data ko galat changes se bachata hai, aur Abstraction (`ABC`) guarantee deta hai ki har subclass zaroori methods zaroor implement karegi.",
            humanGuide: [
              "Jaise car mein aap brake pedal dabate ho (public method), andar ke wires nahi chhedte—waise hi Python mein internal data ko `_balance` rakh kar methods/`@property` se validate karte hain (Encapsulation).",
              "Aur `ABC` + `@abstractmethod` ek rulebook banata hai: maan lo `PaymentGateway` mein `pay()` abstract method hai, to agar koi `UPIPayment` banate waqt `pay()` likhna bhool gaya, to Python turant error pakad lega!",
            ],
            lineByLine: [
              { code: "class PaymentGateway(ABC):", meaning: "Abstract contract class jiska direct object nahi ban sakta." },
              { code: "@abstractmethod def pay(self, amount: float):", meaning: "Rule set karta hai ki har gateway class ko `pay()` likhna hi padega." },
              { code: "if amount > self._balance: raise ValueError(...)", meaning: "Encapsulation balance ko negative hone se rokta hai." },
              { code: "w.checkout(350, UPIPayment())", meaning: "Koi bhi `PaymentGateway` subclass `checkout()` mein plug ho sakti hai." },
            ],
            productionUseCase: {
              title: "Razorpay / Stripe Switch & S3 vs Local Storage Drivers",
              scenario:
                "Real apps mein ek `StorageBackend(ABC)` interface banta hai: dev laptop par `LocalStorage` aur production server par `S3Storage` plug ho jata hai bina checkout/upload logic badle!",
              snippet: `class StorageBackend(ABC):\n    @abstractmethod\n    def upload(self, key: str, data: bytes) -> str: ...`,
            },
            commonMistakes: [
              {
                wrong: "Direct `PaymentGateway()` banana ya bahar se `w._balance = -500` set karna",
                right: "Concrete subclass (`UPIPayment()`) use karo aur validated `checkout()` method call karo",
                why: "Abstract class par `TypeError` aata hai aur `_balance` direct chhedne se validation bypass ho jati hai.",
              },
            ],
            miniTask:
              "Ek nayi `CardPayment(PaymentGateway)` class add karke `w.checkout(200, CardPayment())` Run karo!",
            keyTakeaways: [
              "Internal state ko `_attr` aur validated methods ke peeche safe rakho.",
              "`ABC` incomplete subclasses ko instantiate hone se rokta hai.",
              "Pluggable backends (Razorpay/Stripe) ke liye best design pattern hai.",
            ],
          },
        },
        codeExample: `from abc import ABC, abstractmethod\n\nclass PaymentGateway(ABC):\n    @abstractmethod\n    def pay(self, amount: float) -> str:\n        pass\n\nclass UPIPayment(PaymentGateway):\n    def pay(self, amount: float) -> str:\n        return f"Paid ₹{amount} via UPI"\n\nclass WalletAccount:\n    def __init__(self, balance: float):\n        self._balance = balance\n    def checkout(self, amount: float, gateway: PaymentGateway):\n        if amount > self._balance:\n            raise ValueError("Insufficient wallet balance")\n        self._balance -= amount\n        return gateway.pay(amount)\n\nw = WalletAccount(1000)\nprint(w.checkout(350, UPIPayment()))`,
        quiz: {
          prompt: "Quick Check: Instantiating an abstract class",
          code: `from abc import ABC, abstractmethod\nclass Shape(ABC):\n    @abstractmethod\n    def area(self): pass\n\ns = Shape()`,
          options: [
            { id: "a", label: "Creates Shape object with area() returning None" },
            { id: "b", label: "Raises TypeError (cannot instantiate abstract class)" },
            { id: "c", label: "Raises SyntaxError" },
            { id: "d", label: "Returns None" },
          ],
          correctId: "b",
          explanationCorrect:
            "`Shape` has an unimplemented `@abstractmethod` (`area`), so Python blocks direct instantiation with `TypeError`.",
          explanationWrong:
            "Abstract classes with unimplemented `@abstractmethod`s cannot be instantiated directly—only concrete subclasses can.",
          explanationCorrectHinglish:
            "Bilkul sahi! `Shape` mein `@abstractmethod` hai isliye direct `Shape()` banane par `TypeError` aayega.",
          explanationWrongHinglish:
            "Abstract class ko direct instantiate nahi kar sakte—pehle subclass mein `area()` implement karna padega!",
        },
      },
      {
        slug: "python-generators-yield",
        title: "Iterators, Generators (`yield`) & Lazy Memory",
        readTime: "6 min",
        difficulty: "Intermediate",
        type: "Visualizer",
        visualizer: "generator-yield",
        summary:
          "Stream gigabytes of log lines or millions of records using O(1) RAM with `yield` and generator expressions.",
        keyTakeaways: [
          "`yield` pauses the function and sends one item at a time instead of building a huge list.",
          "Generator expressions `(x * x for x in range(10**6))` use parentheses instead of `[]`.",
          "Generators are single-pass: once exhausted, recreate them to iterate again.",
        ],
        explain: {
          en: {
            definition:
              "A Generator (`yield`) is a lazy iterator function that suspends execution after yielding each item and resumes on demand without allocating a full collection in RAM.",
            whyCreated:
              "Building lists for millions of rows or 5GB log files exhausts RAM (`OOMKilled`); `yield` was created to stream arbitrarily large datasets in constant O(1) memory.",
            summary:
              "Instead of loading 10 million items into RAM all at once with `return [...]`, `yield` hands you one item at a time on demand—keeping memory O(1).",
            humanGuide: [
              "Suppose you need to scan a 5 GB server log file for errors. Loading it into a list (`lines = f.readlines()`) crashes the server with Out-Of-Memory (`OOMKilled`).",
              "A generator acts like a conveyor belt: every `yield` hands you ONE item, freezes its local variable (`n`), and waits until the next `next()` or loop iteration—keeping RAM O(1)!",
            ],
            lineByLine: [
              { code: `yield n`, meaning: "Pauses the function, returns `n`, and remembers local state for next iteration." },
              { code: `big_gen = even_stream(10000)`, meaning: "Does NOT run the loop yet—creates a ~200-byte generator object." },
              { code: `next(big_gen)`, meaning: "Resumes execution right after `yield` until the next value." },
            ],
            productionUseCase: {
              title: "Streaming 5GB Log Files & CSV Exports",
              scenario: "FastAPI `StreamingResponse` and ETL data pipelines yield database rows/CSV chunks lazily so exporting 1 million rows uses ~2MB RAM instead of 2GB.",
              snippet: `def stream_errors(path):\n    with open(path) as f:\n        for line in f:\n            if "ERROR" in line:\n                yield line`,
            },
            commonMistakes: [
              {
                wrong: `gen = (x for x in nums)\ncount = len(list(gen))\nfirst = list(gen)[0]  # empty!`,
                right: `items = list(gen)  # materialize once if needed twice`,
                why: "Generators exhaust after one pass—iterating `gen` a second time yields nothing (`[]`).",
              },
            ],
            miniTask: "Sum squares of `0..999` with a generator expression `sum(x * x for x in range(1000))` without creating a list.",
            keyTakeaways: [
              "`yield` = lazy streaming (O(1) RAM).",
              "Use `(expr for x in seq)` inside `sum()`, `any()`, `max()`.",
              "Generators exhaust after one pass.",
            ],
          },
          hinglish: {
            definition:
              "Generator (`yield`) ek lazy iterator hai jo ek-ek item dekar wahin pause ho jata hai aur agle demand par wahin se resume hota hai—poori list RAM mein nahi banta.",
            whyCreated:
              "5 GB log file ya 1 crore database rows ek saath list mein bharne se server Out-Of-Memory crash ho jata hai—O(1) memory streaming ke liye `yield` banaya gaya.",
            summary:
              "Crore records RAM mein bharne (`return [...]`) ke bajaye `yield` ek-ek item zaroorat padne par deta hai—RAM usage hamesha O(1) rehta hai.",
            humanGuide: [
              "Maan lo aapko 5 GB ki server log file process karni hai. Agar poori file list mein load ki to server `OutOfMemory` se crash ho jayega!",
              "Generator ek conveyor belt jaisa hai: `yield` par function ruk kar ek item deta hai aur agle `next()` par wahin se resume hota hai—isliye RAM hamesha O(1) (~200 bytes) rehti hai.",
            ],
            lineByLine: [
              { code: `yield n`, meaning: "Function ko wahin pause karke `n` deta hai aur local state yaad rakhta hai." },
              { code: `big_gen = even_stream(10000)`, meaning: "Loop turant nahi chalta—sirf chhota generator object banta hai." },
              { code: `next(big_gen)`, meaning: "Agle `yield` tak function ko resume karta hai." },
            ],
            productionUseCase: {
              title: "Large CSV Exports & FastAPI StreamingResponse",
              scenario: "Real backends mein 10 lakh DB rows CSV mein export karne ke liye `yield` se chunks stream kiye jate hain taaki server RAM kabhi spike na ho.",
              snippet: `def stream_errors(path):\n    with open(path) as f:\n        for line in f:\n            if "ERROR" in line:\n                yield line`,
            },
            commonMistakes: [
              {
                wrong: `gen = (x for x in nums)\nlen(list(gen)); list(gen)[0]  # khali!`,
                right: `items = list(gen)  # do baar chahiye to ek baar save karo`,
                why: "Generator sirf 1 baar chalta hai—exhaust hone ke baad dubara iterate karne par `[]` milta hai.",
              },
            ],
            miniTask: "Bina list banaye `print(sum(x * x for x in range(1000)))` run karke dekho.",
            keyTakeaways: [
              "`yield` se O(1) RAM mein bade streams process hote hain.",
              "Lazy expressions ke liye `()` use karo.",
              "Generator ek hi baar iterate hota hai.",
            ],
          },
        },
        codeExample: `import sys\n\ndef even_stream(limit):\n    for n in range(0, limit, 2):\n        yield n\n\nbig_list = [n for n in range(0, 10000, 2)]\nbig_gen = even_stream(10000)\n\nprint("List bytes:", sys.getsizeof(big_list))\nprint("Generator bytes:", sys.getsizeof(big_gen))\nprint("First 3:", next(big_gen), next(big_gen), next(big_gen))`,
        quiz: {
          prompt: "Quick Check: Exhausted generator behavior",
          code: `g = (x * 10 for x in [1, 2])\nprint(list(g), list(g))`,
          options: [
            { id: "a", label: "[10, 20] [10, 20]" },
            { id: "b", label: "[10, 20] []" },
            { id: "c", label: "StopIteration crash" },
            { id: "d", label: "[10] [20]" },
          ],
          correctId: "b",
          explanationCorrect:
            "First `list(g)` consumes `[10, 20]`, leaving `g` exhausted (`[]`) for the second call.",
          explanationWrong:
            "Generators are single-pass, so the second `list(g)` returns `[]`.",
          explanationCorrectHinglish:
            "Sahi! Generator ek baar consume hone ke baad `[]` deta hai.",
          explanationWrongHinglish:
            "Generator single-pass hota hai—doosri baar `[]` milega!",
        },
      },
    ],
  },
];
