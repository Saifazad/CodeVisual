export interface FriendlyErrorHint {
  errorType: string;
  hinglish: string;
  en: string;
  quickFix: string;
}

const ERROR_PATTERNS: Array<{
  pattern: RegExp;
  hint: FriendlyErrorHint;
}> = [
  {
    pattern: /IndentationError/i,
    hint: {
      errorType: "IndentationError",
      hinglish:
        "`if`, `for`, `def` ke baad wali lines mein spaces barabar nahi hain. Python mein har block ke andar exact 4 spaces hone chahiye.",
      en: "Spaces inside a block after `if`, `for`, or `def` are misaligned. Keep a consistent 4-space indentation.",
      quickFix: "Align lines under `:` using 4 spaces (don't mix tabs and spaces).",
    },
  },
  {
    pattern: /SyntaxError/i,
    hint: {
      errorType: "SyntaxError",
      hinglish:
        "Kahin syntax chhoot gaya hai—jaise `if`/`for`/`def` ke end mein `:` lagana, ya `()`, `[]`, ya quotes `\"...\"` band karna.",
      en: "Python could not parse a line—often a missing `:` after `if`/`for`/`def`, or an unclosed `(`, `[`, or quote.",
      quickFix: "Check the line number above for missing `:`, parentheses, or quotes.",
    },
  },
  {
    pattern: /NameError/i,
    hint: {
      errorType: "NameError",
      hinglish:
        "Aap kisi aise variable ya function ko use kar rahe ho jo abhi define hi nahi hua—spelling ya uppercase/lowercase check karo!",
      en: "You referenced a variable or function name before defining it—check for typos or capitalization mismatches.",
      quickFix: "Verify exact variable spelling and define it before calling/printing.",
    },
  },
  {
    pattern: /TypeError/i,
    hint: {
      errorType: "TypeError",
      hinglish:
        "Do alag data types ko galti se saath mila diya (jaise string + int), ya function ko galat number of arguments bhej diye.",
      en: "An operation combined incompatible types (like `str + int`), or a function received the wrong number of arguments.",
      quickFix: "Convert types explicitly (`str(x)` or `int(x)`) or check function parameters.",
    },
  },
  {
    pattern: /IndexError/i,
    hint: {
      errorType: "IndexError",
      hinglish:
        "List ke size se bahar ka index access karne ki koshish hui! Yaad rakho `n` items ki list mein aakhri index `n - 1` hota hai.",
      en: "You accessed a list index outside its bounds. Remember a list of length `n` has valid indices `0` to `n - 1`.",
      quickFix: "Check `len(arr)` or loop bounds (`range(len(arr))`).",
    },
  },
  {
    pattern: /KeyError/i,
    hint: {
      errorType: "KeyError",
      hinglish:
        "Dictionary mein woh key maujood hi nahi hai jo aap `d[key]` se maang rahe ho. Crash se bachne ke liye `d.get(key, default)` use karo.",
      en: "That key does not exist in the dictionary. Use `d.get(key, default)` to avoid crashing on missing keys.",
      quickFix: "Replace `d[key]` with `d.get(key)` or check `if key in d:`.",
    },
  },
  {
    pattern: /ValueError/i,
    hint: {
      errorType: "ValueError",
      hinglish:
        "Type sahi hai lekin value galat hai—jaise `'abc'` ko `int('abc')` mein badalna ya empty sequence par galat unpack karna.",
      en: "The argument type is right, but its value is invalid (e.g., `int('abc')` or mismatched tuple unpacking).",
      quickFix: "Validate input strings/numbers before converting or unpacking.",
    },
  },
  {
    pattern: /ZeroDivisionError/i,
    hint: {
      errorType: "ZeroDivisionError",
      hinglish:
        "Number ko `0` se divide karne ki koshish hui! Divide karne se pehle `if denom != 0:` check lagao.",
      en: "Division or modulo by zero is undefined. Guard with `if denom != 0:` before dividing.",
      quickFix: "Check that the divisor is not `0` before `/` or `//` or `%`.",
    },
  },
  {
    pattern: /AttributeError/i,
    hint: {
      errorType: "AttributeError",
      hinglish:
        "Us object par yeh `.method()` ya property exist nahi karti—aksar tab aata hai jab variable `None` ho jaye (`None.append`).",
      en: "That object has no such method or attribute—often happens when a variable unexpectedly became `None`.",
      quickFix: "Print `type(obj)` or verify the function returned a value instead of `None`.",
    },
  },
  {
    pattern: /RecursionError/i,
    hint: {
      errorType: "RecursionError",
      hinglish:
        "Function khud ko bina ruke baar-baar call kar raha hai (~1000 limit cross)! Base case condition check karo.",
      en: "Your recursive function called itself past Python's stack limit (~1000). Check your base case!",
      quickFix: "Make sure the base case triggers and `n` moves closer to it every call.",
    },
  },
  {
    pattern: /ModuleNotFoundError/i,
    hint: {
      errorType: "ModuleNotFoundError",
      hinglish:
        "Yeh external library browser Pyodide sandbox mein pre-installed nahi hai—local Python `pip install` mein chalegi.",
      en: "That third-party package is not loaded in the browser Pyodide sandbox—run it locally after `pip install`.",
      quickFix: "Use Python standard-library modules here or run locally in your `.venv`.",
    },
  },
];

/** Match raw Python traceback output to a human-friendly error explanation. */
export function explainPythonError(output: string): FriendlyErrorHint | null {
  for (const entry of ERROR_PATTERNS) {
    if (entry.pattern.test(output)) {
      return entry.hint;
    }
  }
  return null;
}
