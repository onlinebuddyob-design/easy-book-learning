window.ATBS_DATA.chapters.push(

    {
      id: 0,
      title: "Ch 0: Introduction — Automation Mindset",
      badge: "Starter Spark",
      estTime: "10 min",
      xpReward: 100,
      analogy: {
        title: "60-Second Desi Analogy: Munshi vs Software",
        text: "Socho ek shop ya export office me har roz 500 Excel rows check karni hoti hain, 100 PDF rename karne padte hain, aur har supplier ko email bhejna padta hai. Ek insaan ko isme 4 ghante lagenge aur galti bhi hogi. Python ek aisa wafadar digital munshi hai jo bina thake, 0 galti ke saath wahi kaam 3 second me kar deta hai — bas aapko usko saaf instructions (code) likhni aani chahiye."
      },
      concepts: [
        {
          heading: "Programming Kya Hai & AI Jamane Me Python Kyu Seekhein?",
          points: [
            "Programming matlab computer ko step-by-step exact instructions dena.",
            "3rd Edition ka sabse bada myth-buster: 'AI Won't Replace Programmers' — AI sirf tool hai. Jab tak aapko logic, debugging aur code padhna nahi aayega, aap AI ka galat code bhi nahi pakad paoge.",
            "Aapko heavy math (calculus/algebra) nahi chahiye — sirf basic arithmetic (+, -, *, /) aur saaf logical soch chahiye.",
            "Book ke 2 main parts hain: Part 1 (Ch 1–9) Python ki neev (basics se Regex tak), aur Part 2 (Ch 10–24) real-world automation (Files, Web, Excel, Google Sheets, SQLite, PDF, OCR, GUI Bots)."
          ],
          code: "# Python ka golden rule: Jo insaan samajh sake, wahi best code hai\nprint('Mission ATBS 3rd Edition Shuru!')"
        },
        {
          heading: "Interactive Shell vs File Editor",
          points: [
            "Interactive Shell (>>>): Ek-ek line turant test karne ke liye (jaise calculator ya quick check).",
            "File Editor (.py file): Poora program save karke baar-baar chalane ke liye.",
            "Smart Question Rule (Book Tip): Jab bhi atak jao, error message poora padho, batao aap kya expect kar rahe the, aur exact kya code chalaya."
          ],
          code: ">>> 2 + 2\n4\n>>> 'Boss' * 3\n'BossBossBoss'"
        }
      ],
      traps: [
        "Trap 1: Sirf video ya book padhte rehna bina code type kiye — coding padhne se nahi, haath se chalane aur error theek karne se aati hai.",
        "Trap 2: Copy-paste karke aage badh jana — har line ka matlab samjho: 'Agar main ye value badal doon toh kya hoga?'"
      ],
      practiceQA: [
        { q: "Kya coding seekhne ke liye advanced math zaroori hai?", a: "Bilkul nahi. Automation ke liye sirf basic math aur step-by-step logic chahiye." },
        { q: "Interactive shell aur .py file me kya farq hai?", a: "Shell ek line turant chalata hai (test ke liye), .py file poora script save karke run karti hai." }
      ],
      codeLab: {
        hasMissionTest: false,
        title: "Free Playground: Pehla Python Code Chalao",
        desc: "Yahan bina kisi darr ke code likho aur 'Run Code' dabao! Naam, age ya apna koi math formula print karke dekho.",
        starterCode: "# Apna pehla Python code yahan test karo\nname = 'Boss'\ngoal = 'Top 1% Python Master'\nprint(f'Welcome {name}! Target: {goal}')\nprint('2 + 3 * 4 =', 2 + 3 * 4)",
        hint: "f-string ke andar {variable} likhne se value seedha print ho jati hai.",
        solution: "name = 'Boss'\nprint(f'Hello {name}!')\nprint('Ha ' * 3)"
      },
      games: [
        {
          type: "predict",
          prompt: "Interactive shell me '>>>' dekhne ka kya matlab hota hai?",
          code: ">>> 10 + 5",
          options: ["Python ready hai aapka agla command lene ke liye", "Program me syntax error aa gaya hai", "Loop infinite ho gaya hai", "File save ho gayi hai"],
          answer: 0,
          explain: "'>>>' prompt dikhata hai ki Python Interactive Shell agla expression ya command sunne ke liye ready hai."
        },
        {
          type: "predict",
          prompt: "AI ke zamane me bhi Python basics seekhna kyu zaroori hai?",
          code: "# AI ne code diya par usme bug hai",
          options: ["Logic samjhe bina aap AI ke bugs aur automation flow fix nahi kar sakte", "Python sirf bina internet ke chalta hai", "AI sirf JavaScript likhta hai", "Math exams pass karne ke liye"],
          answer: 0,
          explain: "Book ka 3rd Edition clear bolta hai: AI aapki speed badha sakta hai, par code verify, debug aur customize karne ke liye core logic aapko hi aana chahiye."
        },
        {
          type: "bug",
          prompt: "Niche diye flow me beginner ki sabse badi galti kaunsi hai?",
          code: "1. Chapter padha\n2. Code copy-paste kiya\n3. Bina output predict kiye aage badh gaye",
          options: ["Step 3: Bina output soche aur khud type kiye aage badhna", "Step 1: Chapter padhna", "Step 2: Editor kholna", "Koi galti nahi hai"],
          answer: 0,
          explain: "Active learning tab hoti hai jab aap code run karne se pehle dimag me uska output guess karo aur khud values change karke test karo."
        },
        {
          type: "fill",
          prompt: "Poora automation script save karke baar-baar chalane ke liye hum kaunse extension ki file banate hain?",
          code: "my_automation.____",
          options: [".py", ".txt", ".html", ".exe"],
          answer: 0,
          explain: "Python scripts hamesha '.py' extension ke saath save kiye jaate hain."
        }
      ],
      flashcards: [
        { front: ">>> (Triple Greater-Than) kya hai?", back: "Python Interactive Shell ka prompt — yahan ek-ek command turant test hota hai." },
        { front: "ATBS 3rd Edition ke 2 bade hisse?", back: "Part 1 (Ch 1-9): Python basics se Regex tak. Part 2 (Ch 10-24): Files, Web, Excel, Sheets, SQLite, PDF, OCR, Bots." },
        { front: "Kisi bug ke liye madad maangne ka smart tareeka?", back: "1) Kya karne ki koshish kar rahe ho, 2) Poora error traceback, 3) Exact code jo chalaya." }
      ]
    },
    {
      id: 1,
      title: "Ch 1: Python Basics — Data, Variables & Built-ins",
      badge: "Syntax Starter",
      estTime: "20 min",
      xpReward: 150,
      analogy: {
        title: "60-Second Desi Analogy: Kitchen Dabbe (Variables) & Label",
        text: "Variable ek kitchen ka dabba hai jis par naam likha hota hai (jaise `chai_price = 15`). Dabbe ke andar number (`int`/`float`) ya text (`str`) rakha jata hai. Python strict hai: aap number aur text ko bina convert kiye seedha `+` nahi kar sakte — pehle `str(15)` karke label chipkana padega!"
      },
      concepts: [
        {
          heading: "Expressions vs Statements & Data Types",
          points: [
            "Expression = Values + Operators jo evaluate hokar ek single value banta hai (e.g. `2 + 3` -> `5`).",
            "Statement = Koi action karta hai, par single value return nahi karta (e.g. `spam = 10` ek assignment statement hai).",
            "3 Core Types: `int` (42, -5), `float` (3.14, 42.0), `str` ('Hello').",
            "Precedence order: `**` (power) -> `*`, `/`, `//` (integer division), `%` (remainder) -> `+`, `-`."
          ],
          code: "print(2 ** 3)     # 8 (power)\nprint(22 // 8)    # 2 (bina decimal bhag)\nprint(22 % 8)     # 6 (shesh / remainder)\nprint(type(42.0)) # <class 'float'>"
        },
        {
          heading: "Strings: Concatenation (+) vs Replication (*)",
          points: [
            "`'Alice' + 'Bob'` -> `'AliceBob'` (sirf string + string chalta hai).",
            "`'Alice' + 42` -> `TypeError`! Fix: `'Alice' + str(42)`.",
            "`'Ha' * 3` -> `'HaHaHa'` (string * integer chalta hai, par string * float ya string * string error dega)."
          ],
          code: "print('Score: ' + str(99))\nprint('Go! ' * 3)"
        },
        {
          heading: "Must-Know Built-in Functions (3rd Edition)",
          points: [
            "`input()` hamesha **string (`str`)** deta hai — chahe user `25` type kare! Math ke liye `int()` ya `float()` lagana zaroori hai.",
            "`len('hello')` -> `5` (length batata hai).",
            "`round(3.14159, 2)` -> `3.14` (aur `round(3.5)` -> `4`, `round(2.5)` -> `2` banker's rounding!).",
            "`abs(-25)` -> `25` (negative sign hata kar distance deta hai).",
            "`type(x)` -> value ka data type batata hai."
          ],
          code: "age = int(input('Age daalo: '))\nprint(f'Agle saal aap {age + 1} ke hoge!')\nprint(round(9.0949, 2))  # 9.09\nprint(abs(-42))          # 42"
        },
        {
          heading: "Variable Naming Rules & Binary Basics",
          points: [
            "Sirf letters, numbers, aur underscore `_` allowed hain. Number se shuru NAHI ho sakta (`100var` invalid, `var_100` valid).",
            "Case-sensitive hota hai: `spam` aur `SPAM` alag variables hain.",
            "3rd Ed Bonus: Computer har cheez `0` aur `1` (bits) me store karta hai — 8 bits = 1 byte. `bin(42)` binary aur `hex(42)` hex dikhata hai! Hard drive wale 1000^3 use karte hain jabki OS 1024^3 (GiB/TiB) use karta hai."
          ],
          code: "order_qty = 50      # Valid (snake_case best practice)\n# 1st_order = 50    # SyntaxError!"
        }
      ],
      traps: [
        "Trap 1 (`input()` trap): `age = input()` ke baad `age + 1` karne par `TypeError` aata hai kyunki `input()` string deta hai. Pehle `int(age)` karo!",
        "Trap 2 (Silent non-update): `bacon = 20` ke baad sirf `bacon + 1` likhne se `bacon` 21 nahi hota! `bacon = bacon + 1` likhna padta hai.",
        "Trap 3 (`int('3.14')` crash): String decimal `'3.14'` ko seedha `int('3.14')` karoge toh `ValueError` aayega. Pehle `float('3.14')` karo.",
        "Trap 4 (`42 == '42'`): Number `42` aur string `'42'` equal nahi hote (`False`), par `42 == 42.0` `True` hota hai!"
      ],
      practiceQA: [
        { q: "bacon = 20; bacon + 1 — ab bacon me kya hoga?", a: "20 hi rahega, kyunki bacon + 1 sirf evaluate hua, reassign (bacon = bacon + 1) nahi hua." },
        { q: "'I have eaten ' + 99 + ' burritos.' error kyu deta hai?", a: "99 integer hai aur string ke saath sirf string jud sakta hai. Fix: str(99) use karo." },
        { q: "100 aur eggs me valid variable name kaunsa hai?", a: "eggs valid hai; 100 invalid hai kyunki variable number se start nahi ho sakta." }
      ],
      codeLab: {
        hasMissionTest: true,
        title: "Mission 1: GST Receipt Builder",
        desc: "`receipt_summary(item, price, qty)` complete karo: subtotal = price * qty, total = round(subtotal * 1.18, 2), aur return `\"<qty>x <item> = Rs <total>\"` (Example: `\"2x Pen = Rs 23.6\"`).",
        starterCode: "def receipt_summary(item, price, qty):\n    # Apna code yahan likho\n    subtotal = price * qty\n    total = 0\n    return \"\"\n\n# Test print:\nprint(receipt_summary('Pen', 10, 2))",
        hint: "`total = round(subtotal * 1.18, 2)` aur `return f\"{qty}x {item} = Rs {total}\"` use karo!",
        solution: "def receipt_summary(item, price, qty):\n    subtotal = price * qty\n    total = round(subtotal * 1.18, 2)\n    return f\"{qty}x {item} = Rs {total}\"\n\nprint(receipt_summary('Pen', 10, 2))"
      },
      games: [
        {
          type: "predict",
          prompt: "Is code ka final output kya hoga?",
          code: "bacon = 20\nbacon + 1\nprint(bacon)",
          options: ["20", "21", "Error", "'201'"],
          answer: 0,
          explain: "'bacon + 1' sirf 21 calculate karta hai par 'bacon' variable me store nahi karta. Store karne ke liye 'bacon = bacon + 1' likhna padta."
        },
        {
          type: "predict",
          prompt: "Python me is expression ka result kya aayega?",
          code: "print('spam' * 3)",
          options: ["'spamspamspam'", "'spam3'", "TypeError", "'spam spam spam'"],
          answer: 0,
          explain: "String ko integer se '*' karne par string utni baar repeat ho jati hai."
        },
        {
          type: "bug",
          prompt: "Is code me crash kis line par aur kyu hoga?",
          code: "qty = input('Qty: ')  # user typed 5\ntotal = qty * 100\nprint('Total: ' + total)",
          options: ["Line 2 & 3 dono: qty string hai, '5'*100 string banega, ya int hone par Line 3 str+int se crash hogi", "Line 1 syntax error", "Koi bug nahi, 500 print hoga", "input() sirf float deta hai"],
          answer: 0,
          explain: "input() hamesha string deta hai! '5' * 100 se '5555...' (100 baar) ban jayega! Sahi logic ke liye int(qty) aur output me str(total) ya f-string chahiye."
        },
        {
          type: "predict",
          prompt: "Output guess karo:",
          code: "print(22 // 8, 22 % 8)",
          options: ["2 6", "2.75 6", "2 2", "3 2"],
          answer: 0,
          explain: "'//' floor/integer division hai (22 me 8 do baar jata hai -> 2) aur '%' remainder deta hai (22 - 16 = 6)."
        },
        {
          type: "fill",
          prompt: "Negative number ko positive magnitude me badalne wala built-in function?",
          code: "distance = ____(-45)  # 45 chahiye",
          options: ["abs", "round", "len", "int"],
          answer: 0,
          explain: "abs() (absolute value) kisi bhi number ka sign hata kar positive distance deta hai."
        },
        {
          type: "bug",
          prompt: "Inme se KAUNSA variable name Python me SyntaxError dega?",
          code: "a) _total_bill\nb) order2_id\nc) 2nd_order\nd) totalBill",
          options: ["c) 2nd_order", "a) _total_bill", "b) order2_id", "d) totalBill"],
          answer: 0,
          explain: "Variable name kabhi bhi digit (0-9) se shuru nahi ho sakta. Underscore '_' se start ho sakta hai."
        },
        {
          type: "predict",
          prompt: "Iska output kya hoga?",
          code: "print(round(9.0949, 2))",
          options: ["9.09", "9.1", "9", "9.095"],
          answer: 0,
          explain: "round(number, 2) decimal ke baad 2 digits tak round karta hai -> 9.09."
        },
        {
          type: "fill",
          prompt: "Error fix karne ke liye blank bharo:",
          code: "msg = 'I ate ' + ____(99) + ' rotis.'",
          options: ["str", "int", "len", "float"],
          answer: 0,
          explain: "Integer 99 ko string ke saath '+' se jodne ke liye pehle str(99) banana zaroori hai."
        }
        ,
        {
          type: "blocks",
          prompt: "Code Blocks Puzzle: User se age puch ke agle saal ki age print karne ka sahi order banao (click lines in order):",
          blocks: [
            "age = input('Age: ')",
            "next_age = int(age) + 1",
            "print('Next year: ' + str(next_age))"
          ],
          explain: "Pehle input() string leta hai -> phir int(age) + 1 se math hota hai -> last me str(next_age) se print hota hai!"
        }
      ],
      flashcards: [
        { front: "Expression aur Statement me kya farq hai?", back: "Expression evaluate hokar ek single value banta hai (2+2 -> 4). Statement action karta hai (x = 4)." },
        { front: "input() hamesha kis type ki value return karta hai?", back: "Hamesha String (str), chahe user number hi kyu na type kare." },
        { front: "int('99.5') kyu fail hota hai?", back: "int() decimal string seedha parse nahi kar sakta. Pehle int(float('99.5')) karna padta hai." },
        { front: "round() aur abs() kya karte hain?", back: "round(x, n) decimal digits round karta hai; abs(x) negative sign hata kar positive value deta hai." }
      ]
    },
    {
      id: 2,
      title: "Ch 2: if-else & Flow Control — Smart Decisions",
      badge: "Logic Gate",
      estTime: "20 min",
      xpReward: 180,
      analogy: {
        title: "60-Second Desi Analogy: Train Track Switch & Guard",
        text: "Abhi tak program seedhi patri par chalta tha. `if / elif / else` ek railway track switch hai: agar signal `True` hai toh left patri (`if` block) par jao, nahi toh next check (`elif`), aur agar kuch match na ho toh default patri (`else`)."
      },
      concepts: [
        {
          heading: "Booleans, Comparison & Boolean Operators",
          points: [
            "Sirf 2 Boolean values: `True` aur `False` (T aur F capital, baaki small!).",
            "6 Comparison Operators: `==`, `!=`, `<`, `>`, `<=`, `>=`.",
            "`=` vs `==` ka farq: `=` value store karta hai (assignment); `==` compare karta hai (barabar hai kya?).",
            "3 Boolean Operators (Priority order): `not` (ulta karta hai) -> `and` (dono True chahiye) -> `or` (koi ek True chalega)."
          ],
          code: "print((5 > 4) and (3 == 5))       # False\nprint((5 > 4) or (3 == 5))        # True\nprint(not (5 > 4))                # False"
        },
        {
          heading: "Blocks, Indentation & if / elif / else Rules",
          points: [
            "Colon `:` ke baad 4 spaces indent (tab nahi, 4 spaces standard) ek naya Block shuru karta hai.",
            "Ek `if-elif-else` chain me **sirf EK** clause chalta hai! Jaise hi pehli condition `True` milti hai, baaki saare `elif` aur `else` skip ho jaate hain.",
            "3rd Edition Example — **Vampire Bug (`elif` order trap)**: Agar `elif age > 100:` ko `elif age > 2000:` ke upar likh doge, toh `age = 3000` par `age > 100` hi True ho jayega aur `age > 2000` kabhi chalega hi nahi!"
          ],
          code: "age = 3000\nif age > 2000:      # Specific/badi condition PEHLE!\n    print('Vampire!')\nelif age > 100:\n    print('Grannie!')\nelse:\n    print('Normal')"
        },
        {
          heading: "3rd Ed Programs: Opposite Day & Dishonest Capacity",
          points: [
            "**Opposite Day**: Boolean toggle `x = not x` sikhata hai.",
            "**Dishonest Capacity Calculator**: User se `TB`/`GB` puch ke real vs advertised storage nikalta hai (`if unit == 'TB' or unit == 'tb':`).",
            "Is program ka built-in lesson: Agar user `'MB'` daal de aur `else` na ho, toh `discrepancy` variable banega hi nahi aur baad me `NameError` crash aayega!"
          ],
          code: "unit = 'tb'\nif unit == 'TB' or unit == 'tb':\n    factor = 1000**4 / 1024**4\nelif unit == 'GB' or unit == 'gb':\n    factor = 1000**3 / 1024**3\nelse:\n    factor = 1.0  # Safe default!"
        }
      ],
      traps: [
        "Trap 1 (`if x = 5:`): Condition me `=` nahi `==` lagta hai — `=` likhne par `SyntaxError` aayega.",
        "Trap 2 (`elif` Order Bug): Broad condition (`age > 100`) ko narrow condition (`age > 2000`) se pehle rakhna! Hamesha sabse tight/specific condition upar rakho.",
        "Trap 3 (`unit == 'TB' or 'tb'` BUG!): Ye bahut famous Python trap hai! `'tb'` ek non-empty string hai jo hamesha Truthy hoti hai, toh `if unit == 'TB' or 'tb':` har input par True ho jayega! Sahi tarika: `if unit == 'TB' or unit == 'tb':` (dono side poora comparison!).",
        "Trap 4 (IndentationError): Ek block me 4 spaces aur agle me 2 spaces ya Tab mix karna."
      ],
      practiceQA: [
        { q: "(True and True) and (True == False) kya dega?", a: "True and False -> False." },
        { q: "(not False) or (not True) kya dega?", a: "True or False -> True." },
        { q: "== aur = me kya antar hai?", a: "== compare karta hai (Boolean deta hai); = variable me value assign karta hai." }
      ],
      codeLab: {
        hasMissionTest: true,
        title: "Mission 2: Smart Flow Control & Vampire Filter",
        desc: "1) `classify_age(age)`: <12 -> 'Kid', >2000 -> 'Vampire', >100 -> 'Grannie', baaki -> 'Adult'.\n2) `shipping_fee(order_total, is_vip)`: agar `is_vip` True ya `order_total >= 1000` toh `0`, warna `60`.",
        starterCode: "def classify_age(age):\n    # elif ka sahi order dhyan se lagao!\n    pass\n\ndef shipping_fee(order_total, is_vip):\n    # Boolean OR use karo\n    pass\n\nprint(classify_age(3000), shipping_fee(500, False))",
        hint: "`age > 2000` ko `age > 100` se PEHLE check karo! Shipping me `if is_vip or order_total >= 1000: return 0`.",
        solution: "def classify_age(age):\n    if age < 12:\n        return 'Kid'\n    elif age > 2000:\n        return 'Vampire'\n    elif age > 100:\n        return 'Grannie'\n    else:\n        return 'Adult'\n\ndef shipping_fee(order_total, is_vip):\n    if is_vip or order_total >= 1000:\n        return 0\n    return 60\n\nprint(classify_age(3000), shipping_fee(500, False))"
      },
      games: [
        {
          type: "predict",
          prompt: "Is code ka output kya hoga? (Dhyan se order dekho!)",
          code: "age = 3000\nif age < 12:\n    print('Kid')\nelif age > 100:\n    print('Grannie')\nelif age > 2000:\n    print('Vampire')",
          options: ["Grannie", "Vampire", "Grannie aur Vampire dono", "Kuch print nahi hoga"],
          answer: 0,
          explain: "3000 > 100 pehle True ho gaya, isliye Python ne 'Grannie' print kiya aur aage ka 'elif age > 2000' skip kar diya!"
        },
        {
          type: "bug",
          prompt: "Is condition me ek khufiya Python trap hai. Kya galti hai?",
          code: "unit = 'MB'\nif unit == 'TB' or 'tb':\n    print('Terabyte detected!')",
          options: ["'tb' hamesha Truthy hai, isliye 'MB' par bhi 'Terabyte detected!' print ho jayega", "SyntaxError aayega", "unit lowercase hona chahiye", "Colon missing hai"],
          answer: 0,
          explain: "Python ise `(unit == 'TB') or ('tb')` padhta hai. Non-empty string `'tb'` hamesha True hoti hai! Sahi code: `unit == 'TB' or unit == 'tb'`."
        },
        {
          type: "predict",
          prompt: "Evaluate karo:",
          code: "print(not ((5 > 4) or (3 == 5)))",
          options: ["False", "True", "Error", "None"],
          answer: 0,
          explain: "(5 > 4) True hai, True or False -> True hota hai, aur `not True` -> False!"
        },
        {
          type: "predict",
          prompt: "Opposite Day logic me output kya aayega?",
          code: "opp = True\nsay = True\nif opp:\n    say = not say\nprint(say)",
          options: ["False", "True", "None", "Error"],
          answer: 0,
          explain: "`say` pehle True tha; `not say` ne usko toggle karke False bana diya."
        },
        {
          type: "bug",
          prompt: "Agar user 'KB' daal de toh is code me kya hoga?",
          code: "unit = 'KB'\nif unit == 'TB':\n    factor = 0.91\nelif unit == 'GB':\n    factor = 0.93\nprint(100 * factor)",
          options: ["NameError: name 'factor' is not defined", "0 print hoga", "100 print hoga", "None print hoga"],
          answer: 0,
          explain: "Na `if` chala na `elif`, toh `factor` kabhi bana hi nahi! `else` lagana zaroori tha."
        },
        {
          type: "fill",
          prompt: "Condition me equality check karne ke liye kaunsa operator lagta hai?",
          code: "if password ____ 'open123':\n    print('Welcome')",
          options: ["==", "=", "!=", "<="],
          answer: 0,
          explain: "`==` compare karta hai; `=` sirf value store karne ke liye hota hai."
        },
        {
          type: "predict",
          prompt: "Is code me kitni lines print hongi?",
          code: "spam = 0\nif spam == 10:\n    print('eggs')\n    if spam > 5:\n        print('bacon')\n    print('spam')\nprint('Done')",
          options: ["Sirf 1 line: 'Done'", "2 lines: 'spam' aur 'Done'", "4 lines", "Kuch nahi"],
          answer: 0,
          explain: "Kyunki `spam == 10` False hai, poora outer `if` block skip ho gaya. Sirf bahar wala `print('Done')` chala."
        }
        ,
        {
          type: "blocks",
          prompt: "Code Blocks Puzzle: Vampire bug na aaye iske liye `if / elif / else` blocks sahi order me lagao:",
          blocks: [
            "if age < 12:\n    print('Kid')",
            "elif age > 2000:\n    print('Vampire')",
            "elif age > 100:\n    print('Grannie')",
            "else:\n    print('Adult')"
          ],
          explain: "Sabse specific/badi condition (`age > 2000`) hamesha `age > 100` se pehle aani chahiye, aur `else` sabse last me!"
        }
      ],
      flashcards: [
        { front: "Boolean Operators ki priority order kya hai?", back: "Pehle `not`, phir `and`, sabse last me `or`." },
        { front: "`if x == 'a' or 'b':` kyu galat hai?", back: "Non-empty string `'b'` hamesha Truthy hoti hai. Sahi: `if x == 'a' or x == 'b':` (ya `x in ('a', 'b')`)." },
        { front: "if-elif-else chain me kitne blocks chal sakte hain?", back: "Maximum EK block. Pehla True milte hi baaki sab skip ho jaate hain." }
      ]
    },
    {
      id: 3,
      title: "Ch 3: Loops — while, for, range() & Modules",
      badge: "Loop Striker",
      estTime: "20 min",
      xpReward: 200,
      analogy: {
        title: "60-Second Desi Analogy: Chai Chalni vs Counting Machine",
        text: "`while` loop tab tak chalta hai jab tak condition True hai — jaise 'jab tak user sahi password na daale, poochte raho'. `for` loop ek fix counting machine hai — jaise 'theek 10 baar ya 1 se 100 tak har item par ye kaam karo'."
      },
      concepts: [
        {
          heading: "while Loop, break & continue",
          points: [
            "`while` condition check karta hai, block chalata hai, aur phir wapas condition par aata hai.",
            "`break`: Loop se turant BAHAR nikal jao (chahe condition True ho).",
            "`continue`: Is round ka baaki code chhod kar seedha loop ke START (condition check) par wapas jao.",
            "Infinite loop me atak jao toh terminal me `Ctrl + C` dabao!"
          ],
          code: "while True:\n    name = input('Naam? ')\n    if name == '':\n        continue   # wapas start par jao\n    if name == 'Boss':\n        break      # loop khatam!\nprint('Welcome Boss!')"
        },
        {
          heading: "for Loops & range(start, stop, step)",
          points: [
            "`range(5)` -> `0, 1, 2, 3, 4` (5 include NAHI hota — stop se ek pehle rukta hai!).",
            "`range(1, 6)` -> `1, 2, 3, 4, 5`.",
            "`range(0, 10, 2)` -> `0, 2, 4, 6, 8` (2-2 ke jump se).",
            "`range(5, -1, -1)` -> `5, 4, 3, 2, 1, 0` (reverse countdown!)."
          ],
          code: "total = 0\nfor num in range(1, 101):\n    total = total + num\nprint(total)  # 5050 (Gauss trick!)"
        },
        {
          heading: "Importing Modules & sys.exit()",
          points: [
            "`import random` se `random.randint(1, 10)` milta hai (1 aur 10 dono inclusive!).",
            "`import sys` ke baad `sys.exit()` likhne se program turant band ho jata hai.",
            "Book Games: **Guess the Number** (`random.randint(1, 20)` + `for` 6 chances) aur **Rock, Paper, Scissors** (nested `while True` input validation + score tracking)."
          ],
          code: "import random, sys\nsecret = random.randint(1, 6)\nif secret == 6:\n    print('Sixer!')\n    sys.exit()"
        }
      ],
      traps: [
        "Trap 1 (`range(1, 10)` me 10 nahi aata!): `range(a, b)` me `b` excluded hota hai. 1 se 10 chahiye toh `range(1, 11)` likho.",
        "Trap 2 (`continue` in `while` loop): Agar `i = i + 1` ko `continue` ke NEECHE likha aur `continue` trigger ho gaya, toh `i` kabhi badhega nahi aur **Infinite Loop** ban jayega!",
        "Trap 3 (File naming trap): Apni Python file ka naam kabhi `random.py` ya `sys.py` mat rakhna, warna `import random` khud ki file import kar lega aur error dega!",
        "Trap 4 (`random.randint(1, 10)` vs `range(1, 10)`): `randint` me dono endpoints (1 aur 10) included hain; `range` me 10 excluded hai!"
      ],
      practiceQA: [
        { q: "range(10), range(0, 10), range(0, 10, 1) me kya farq hai?", a: "Teeno exactly same kaam karte hain: 0 se 9 tak chalte hain." },
        { q: "Infinite loop ko keyboard se kaise rokte hain?", a: "Ctrl + C press karke (KeyboardInterrupt)." },
        { q: "Agar module `spam` me `bacon()` function hai, import spam ke baad kaise call karenge?", a: "`spam.bacon()` likh kar." }
      ],
      codeLab: {
        hasMissionTest: true,
        title: "Mission 3: Loop Striker (Even Sum & Reverse Countdown)",
        desc: "1) `sum_evens(n)`: 1 se `n` tak (n included) saare even numbers ka sum return karo.\n2) `countdown_list(start)`: `start` se `1` tak reverse list return karo (agar `start <= 0` toh `[]`).",
        starterCode: "def sum_evens(n):\n    total = 0\n    # for loop + range(2, n + 1, 2)\n    return total\n\ndef countdown_list(start):\n    # reverse range use karo\n    return []\n\nprint(sum_evens(6), countdown_list(4))",
        hint: "`for i in range(2, n + 1, 2): total += i` aur `list(range(start, 0, -1)) if start > 0 else []`.",
        solution: "def sum_evens(n):\n    total = 0\n    for i in range(2, n + 1, 2):\n        total += i\n    return total\n\ndef countdown_list(start):\n    if start <= 0:\n        return []\n    return list(range(start, 0, -1))\n\nprint(sum_evens(6), countdown_list(4))"
      },
      games: [
        {
          type: "predict",
          prompt: "Is loop ka exact output kya hoga?",
          code: "for i in range(2, 8, 2):\n    print(i, end=' ')",
          options: ["2 4 6", "2 4 6 8", "2 3 4 5 6 7", "0 2 4 6"],
          answer: 0,
          explain: "Start=2, Stop=8 (8 shamil nahi hoga), Step=2 -> 2, 4, 6."
        },
        {
          type: "bug",
          prompt: "Is while loop me kya khatarnak bug hai?",
          code: "i = 0\nwhile i < 5:\n    if i == 2:\n        continue\n    print(i)\n    i = i + 1",
          options: ["Infinite loop! i==2 par continue aayega aur i=i+1 skip ho jayega", "SyntaxError", "2 ke baad loop break ho jayega", "0 se 4 sab print honge"],
          answer: 0,
          explain: "Jab i=2 hoga, `continue` seedha `while i < 5:` par bhej dega aur `i = i + 1` kabhi nahi chalega -> Infinite loop!"
        },
        {
          type: "predict",
          prompt: "break aur continue ke saath output kya print hoga?",
          code: "for x in range(5):\n    if x == 1:\n        continue\n    if x == 3:\n        break\n    print(x)",
          options: ["0 aur 2", "0, 1, 2", "0, 2, 4", "Sirf 0"],
          answer: 0,
          explain: "x=0 print hua. x=1 par continue (skip). x=2 print hua. x=3 par break (loop band)."
        },
        {
          type: "predict",
          prompt: "Reverse range kya produce karega?",
          code: "for i in range(3, 0, -1):\n    print(i)",
          options: ["3, 2, 1", "3, 2, 1, 0", "Kuch nahi (empty)", "0, 1, 2, 3"],
          answer: 0,
          explain: "Start=3, Stop=0 (0 shamil nahi), Step=-1 -> 3, 2, 1."
        },
        {
          type: "fill",
          prompt: "Module `spam` import karne ke baad uske andar ka `bacon()` function call karne ka sahi syntax?",
          code: "import spam\n____",
          options: ["spam.bacon()", "bacon()", "import.bacon()", "spam->bacon()"],
          answer: 0,
          explain: "Module name ke baad dot `.` laga kar function call kiya jata hai: `spam.bacon()`."
        },
        {
          type: "bug",
          prompt: "`random.randint(1, 5)` aur `range(1, 5)` me kya difference hai?",
          code: "a = random.randint(1, 5)\nb = list(range(1, 5))",
          options: ["randint 5 de sakta hai, par range(1, 5) me 5 kabhi nahi aata", "Dono me 5 nahi aata", "Dono me 1 nahi aata", "Koi farq nahi"],
          answer: 0,
          explain: "randint(1, 5) inclusive hai (1,2,3,4,5), jabki range(1, 5) me 5 excluded hai (1,2,3,4)."
        }
        ,
        {
          type: "blocks",
          prompt: "Code Blocks Puzzle: Infinite loop se bachne wala safe `while` loop banao jo 1 se 3 print kare:",
          blocks: [
            "i = 1",
            "while i <= 3:",
            "    print(i)",
            "    i = i + 1"
          ],
          explain: "Counter `i = 1` loop ke bahar initialize hota hai, `while` check karta hai, print karta hai, aur `i = i + 1` loop ko aage badhata hai!"
        }
      ],
      flashcards: [
        { front: "break vs continue me kya farq hai?", back: "break loop ko poora tod kar bahar nikalta hai. continue sirf current iteration skip karke agle round par jata hai." },
        { front: "range(5, -1, -1) kya values deta hai?", back: "5, 4, 3, 2, 1, 0." },
        { front: "sys.exit() kya karta hai?", back: "`import sys` ke baad program ko turant safely terminate karta hai." }
      ]
    },
    {
      id: 4,
      title: "Ch 4: Functions, Scope & Exception Handling",
      badge: "Architect",
      estTime: "25 min",
      xpReward: 220,
      analogy: {
        title: "60-Second Desi Analogy: Mixer Machine & Kitchen vs Hall",
        text: "Function ek mixer machine hai: aap ingredients (`arguments`) daalte ho, machine apna kaam karti hai, aur juice (`return value`) bahar deti hai. Function ke andar jo bartan use hote hain wo uske **Local Scope** me hote hain — kaam khatam hote hi dhul kar bhool jaate hain, jabki **Global Scope** poori dukan me dikhta hai!"
      },
      concepts: [
        {
          heading: "def, Parameters, Arguments & return / None",
          points: [
            "`def` sirf function banata hai — uska code tab chalta hai jab function **call** hota hai.",
            "Parameter = function definition ke bracket me variable (`def greet(name):`). Argument = call karte waqt di gayi asli value (`greet('Boss')`).",
            "`return` function ko turant khatam karke value wapas bhejta hai.",
            "Agar `return` na likho toh Python automatically `None` (`NoneType`) return karta hai — `print()` khud bhi `None` return karta hai!"
          ],
          code: "def add_gst(amount, rate=0.18):\n    return round(amount * (1 + rate), 2)\n\nbill = add_gst(1000)  # 1180.0\nprint('Hi', 'Boss', sep=' -> ', end='!\\n')"
        },
        {
          heading: "Call Stack & Local vs Global Scope",
          points: [
            "**Call Stack**: Jab function A, function B ko call karta hai, toh Python yaad rakhta hai ki B ke khatam hone par A me kahan wapas aana hai.",
            "Local variables function return hote hi destroy ho jaate hain.",
            "Global variable ko function ke andar **read** kar sakte ho, par **change** karne ke liye `global var_name` likhna padta hai.",
            "3rd Ed Trap (`notrandomdice.py`): Agar function ke bahar ek baar `random_number = random.randint(1, 6)` assign karke function sirf usi ko return kare, toh har call me SAME number milega!"
          ],
          code: "def test():\n    global count\n    count = 99  # Global count badal gaya"
        },
        {
          heading: "Exception Handling (try / except) + Collatz",
          points: [
            "Error aane par poora program crash hone se bachane ke liye `try:` aur `except:` lagate hain.",
            "Jo code fail ho sakta hai (jaise `int(user_input)` ya `10 / x`) use `try:` me rakho; error pakadne ka message `except ZeroDivisionError:` ya `except ValueError:` me.",
            "Practice Classic: **The Collatz Sequence** (`even -> n // 2`, `odd -> 3 * n + 1`) + Input Validation with `try/except ValueError`."
          ],
          code: "try:\n    num = int(input('Number: '))\n    print(100 / num)\nexcept ValueError:\n    print('Sirf integer daalo!')\nexcept ZeroDivisionError:\n    print('Zero se divide nahi hoga!')"
        }
      ],
      traps: [
        "Trap 1 (`print()` vs `return`): Function ke andar `print(x)` likh kar bahar `ans = my_func()` karne par `ans` me `None` aata hai! Calculation wapas chahiye toh `return` likho.",
        "Trap 2 (`UnboundLocalError`): Agar function ke andar aapne `eggs = 'local'` likha aur uske pehle `print(eggs)` kiya (ye soch kar ki global wala print hoga), toh Python crash kar dega! Ek scope me variable ya toh local hoga ya global — dono mix nahi.",
        "Trap 3 (Try-block skip): `try:` block me jis line par error aata hai, uske niche ki `try:` lines skip hokar seedha `except:` chalta hai aur wapas nahi laut-ta."
      ],
      practiceQA: [
        { q: "Agar function me return statement na ho toh kya return hota hai?", a: "`None` (jiska data type `NoneType` hota hai)." },
        { q: "Local scope kab banta hai aur kab khatam hota hai?", a: "Function call hote hi banta hai, aur function return hote hi destroy ho jata hai." },
        { q: "notrandomdice.py me har baar same number kyu aata hai?", a: "Kyunki `random.randint(1, 6)` function ke BAHAR sirf ek baar chala aur global variable me fix ho gaya; function sirf wahi purana variable return kar raha hai." }
      ],
      codeLab: {
        hasMissionTest: true,
        title: "Mission 4: Collatz Sequence & Safe Divider",
        desc: "1) `collatz(number)`: even ho toh `number // 2`, odd ho toh `3 * number + 1` return karo.\n2) `safe_divide(a, b)`: `try/except` se `a / b` return karo; ZeroDivisionError par `'Zero se divide nahi ho sakta'`, TypeError par `'Invalid input'`.",
        starterCode: "def collatz(number):\n    pass\n\ndef safe_divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        pass\n\nprint(collatz(3), safe_divide(10, 0))",
        hint: "Collatz: `if number % 2 == 0: return number // 2` else `return 3 * number + 1`. Safe divide me `except TypeError:` bhi add karo!",
        solution: "def collatz(number):\n    if number % 2 == 0:\n        return number // 2\n    return 3 * number + 1\n\ndef safe_divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return 'Zero se divide nahi ho sakta'\n    except TypeError:\n        return 'Invalid input'\n\nprint(collatz(3), safe_divide(10, 0))"
      },
      games: [
        {
          type: "predict",
          prompt: "Is code ka output kya hoga?",
          code: "def greet():\n    print('Hello')\n\nx = greet()\nprint(x)",
          options: ["Hello\\nNone", "Hello\\nHello", "Sirf Hello", "Error"],
          answer: 0,
          explain: "`greet()` ne 'Hello' print kiya, par usme `return` nahi tha, isliye `x` me `None` store hua."
        },
        {
          type: "bug",
          prompt: "Is code me `UnboundLocalError` kyu aayega?",
          code: "eggs = 'global'\ndef spam():\n    print(eggs)\n    eggs = 'local'\nspam()",
          options: ["Function me `eggs = 'local'` assign hone se Python `eggs` ko local maan leta hai, par print() pehle hi padhne ki koshish karta hai", "global keyword nahi lagaya", "Indentation galat hai", "Koi error nahi aayega"],
          answer: 0,
          explain: "Python compile time par dekhta hai ki `spam()` me `eggs` assign hua hai, toh wo use local variable manta hai. Assignment se pehle read karne par `UnboundLocalError` aata hai!"
        },
        {
          type: "predict",
          prompt: "try/except flow samjho — kya print hoga?",
          code: "def div(x):\n    try:\n        print('Start')\n        return 10 / x\n    except ZeroDivisionError:\n        print('Zero Error')\n\nprint(div(0))",
          options: ["Start\\nZero Error\\nNone", "Zero Error\\nNone", "Start\\nZero Error", "Crash hoga"],
          answer: 0,
          explain: "'Start' print hua -> 10/0 par error aaya -> except chala ('Zero Error' print hua) -> except me return nahi hai toh `None` return hokar print hua!"
        },
        {
          type: "predict",
          prompt: "Named parameters ka output batao:",
          code: "print('A', 'B', 'C', sep='-', end='!')",
          options: ["A-B-C!", "A B C!", "A-B-C", "A\\nB\\nC!"],
          answer: 0,
          explain: "`sep='-'` items ke beech dash lagata hai aur `end='!'` newline ki jagah `!` lagata hai."
        },
        {
          type: "predict",
          prompt: "Local scope ka output guess karo:",
          code: "def bacon():\n    ham = 99\n\ndef spam():\n    ham = 10\n    bacon()\n    print(ham)\n\nspam()",
          options: ["10", "99", "Error", "None"],
          answer: 0,
          explain: "`bacon()` ka `ham` alag local scope me hai aur `bacon()` return hote hi khatam ho gaya. `spam()` ka apna `ham` abhi bhi 10 hai!"
        },
        {
          type: "fill",
          prompt: "Function ke andar se bahar ke global variable ko modify karne ke liye kaunsa keyword lagta hai?",
          code: "score = 0\ndef win():\n    ____ score\n    score += 10",
          options: ["global", "nonlocal", "outer", "return"],
          answer: 0,
          explain: "`global score` Python ko batata hai ki naya local variable mat banao, bahar wale global `score` ko hi badlo."
        }
        ,
        {
          type: "blocks",
          prompt: "Code Blocks Puzzle: Safe integer parser function (`try/except`) sahi order me jodo:",
          blocks: [
            "def parse_num(text):",
            "    try:\n        return int(text)",
            "    except ValueError:\n        return None"
          ],
          explain: "Pehle function `def`, uske andar risky `int(text)` ko `try:` me, aur failure handling `except ValueError:` me!"
        }
      ],
      flashcards: [
        { front: "Parameter vs Argument?", back: "Parameter `def` line ka variable name hai; Argument wo actual value hai jo call karte waqt pass hoti hai." },
        { front: "`print()` ki return value kya hoti hai?", back: "`None` (NoneType)." },
        { front: "Call Stack kya karta hai?", back: "Function calls ka record rakhta hai taaki nested function return hone par execution exact sahi jagah wapas aaye." }
      ]
    },
    {
      id: 5,
      title: "Ch 5: Debugging — Exceptions, Assert, Logging & Debugger",
      badge: "Bug Slayer",
      estTime: "20 min",
      xpReward: 220,
      analogy: {
        title: "60-Second Desi Analogy: Car Dashboard Sensors vs Blind Driving",
        text: "Bina debugging tools ke code chalana aisa hai jaise bina speedometer aur engine-light ke gaadi chalana. `assert` aapka seat-belt alarm hai (developer galti par turant bajta hai), `logging` car ka black-box/CCTV hai, aur **Debugger** slow-motion replay hai jahan aap har line par engine rok kar values dekh sakte ho."
      },
      concepts: [
        {
          heading: "Raising Exceptions vs Assertions (assert)",
          points: [
            "`raise Exception('Error message')`: Jab user/input ya expected condition galat ho aur calling code `try/except` se handle kare.",
            "`assert condition, 'Message'`: **Developer sanity check**! Ye programmer ke bugs pakadne ke liye hota hai (user input validation ke liye NAHI, kyunki `python -O` se asserts band kiye ja sakte hain).",
            "Rule: User errors -> `try/except` + `raise`. Programmer logic bugs -> `assert`."
          ],
          code: "def box_print(symbol, width, height):\n    if len(symbol) != 1:\n        raise Exception('Symbol sirf 1 character ka hona chahiye!')\n    assert width >= 2, 'Width kam se kam 2 honi chahiye'"
        },
        {
          heading: "Logging Module (print() se 10x Behtar!)",
          points: [
            "Why not `print()`? Program bada hone par `print()` hatane me asli `print()` bhi delete ho jaate hain!",
            "`logging` me 1 line `logging.disable(logging.CRITICAL)` likh kar saare debug logs ek saath band kar sakte ho.",
            "5 Logging Levels (Low se High): `DEBUG` < `INFO` < `WARNING` < `ERROR` < `CRITICAL`.",
            "File me log save karne ke liye `logging.basicConfig(filename='programLog.txt', level=logging.DEBUG, ...)` use karo."
          ],
          code: "import logging\nlogging.basicConfig(level=logging.DEBUG, format='%(asctime)s - %(levelname)s - %(message)s')\n# logging.disable(logging.CRITICAL)  # Sab band karne ke liye uncomment karo\nlogging.debug('Loop shuru hua')"
        },
        {
          heading: "Debugger Controls & 3rd Ed 'Coin Toss' Bug Hunt",
          points: [
            "**Step Over**: Agli line chalao; agar function call hai toh seedha chala kar aage badho (andar mat ghuso).",
            "**Step In**: Function ke ANDAR ghus kar line-by-line dekho.",
            "**Step Out**: Current function se jaldi bahar niklo.",
            "**Breakpoint**: Kisi line par red dot lagana taaki `Continue` dabane par code wahan aake ruk jaye.",
            "**Book Coin Toss Bug**: `toss = random.randint(0, 1)` (integer `0`/`1`) ko `guess` (`'heads'`/`'tails'` string) se compare kiya gaya tha — `0 == 'tails'` hamesha `False` hota hai!"
          ],
          code: "# Coin Toss Bug Fix:\n# toss = random.randint(0, 1) -> int (0 ya 1)\n# guess -> string ('heads' ya 'tails')\ntoss = 'heads' if random.randint(0, 1) == 1 else 'tails'"
        }
      ],
      traps: [
        "Trap 1 (User Input par `assert`): User ke galat input par kabhi `assert` mat lagao — `assert` sirf 'ye kabhi nahi hona chahiye' code-bugs ke liye hota hai.",
        "Trap 2 (`logging.disable(logging.DEBUG)`): Agar aap `CRITICAL` level pass nahi karoge aur `DEBUG` pass karoge, toh `INFO`/`WARNING`/`ERROR` abhi bhi dikhenge! Sab band karne ke liye `logging.disable(logging.CRITICAL)` use karo.",
        "Trap 3 (Coin Toss Bug #2): Dusri guess ke waqt `guess = input()` ke baad check nahi tha ki user ne `'heads'` ya `'tails'` hi daala ya kuch aur, aur pehle wale bug me `toss` int aur `guess` str tha!"
      ],
      practiceQA: [
        { q: "5 logging levels low se high order me kaunse hain?", a: "DEBUG, INFO, WARNING, ERROR, CRITICAL." },
        { q: "Saare logging messages ek line me kaise band karte hain?", a: "`logging.disable(logging.CRITICAL)` likh kar." },
        { q: "Step In, Step Over aur Step Out me kya farq hai?", a: "Step In function ke andar jata hai; Step Over function ko ek step me chala ke aage badhta hai; Step Out current function khatam karke bahar aata hai." }
      ],
      codeLab: {
        hasMissionTest: true,
        title: "Mission 5: Fix Coin Toss Bug & Box Validator",
        desc: "1) `coin_toss_result(toss_num, guess)`: `0` = `'tails'`, `1` = `'heads'`. `guess` (case-insensitive) match kare toh `True` warna `False`.\n2) `validated_box(symbol, width, height)`: agar `len(symbol) != 1` ya `width < 2` ya `height < 2` toh `raise ValueError(...)`, warna return `symbol * width`.",
        starterCode: "def coin_toss_result(toss_num, guess):\n    # Buggy code fix karo:\n    if toss_num == guess:\n        return True\n    return False\n\ndef validated_box(symbol, width, height):\n    # raise ValueError lagao\n    pass\n\nprint(coin_toss_result(1, 'Heads'), validated_box('*', 4, 2))",
        hint: "`actual = 'heads' if toss_num == 1 else 'tails'` aur `return actual == guess.lower()`. Box me `if len(symbol) != 1: raise ValueError('...')`.",
        solution: "def coin_toss_result(toss_num, guess):\n    actual = 'heads' if toss_num == 1 else 'tails'\n    return actual == guess.lower()\n\ndef validated_box(symbol, width, height):\n    if len(symbol) != 1:\n        raise ValueError('Symbol 1 char ka hona chahiye')\n    if width < 2 or height < 2:\n        raise ValueError('Width aur height >= 2 hone chahiye')\n    return symbol * width\n\nprint(coin_toss_result(1, 'Heads'), validated_box('*', 4, 2))"
      },
      games: [
        {
          type: "bug",
          prompt: "Book ke famous Coin Toss program me sabse bada bug kya hai?",
          code: "guess = 'heads'\ntoss = random.randint(0, 1)  # 0 is tails, 1 is heads\nif toss == guess:\n    print('You got it!')",
          options: ["toss ek integer (0 ya 1) hai aur guess ek string ('heads') — dono kabhi equal nahi honge!", "random.randint(0, 1) sirf 0 deta hai", "if ke baad else missing hai", "SyntaxError hai"],
          answer: 0,
          explain: "Python me `1 == 'heads'` hamesha False hota hai! `toss` ko `'heads'`/`'tails'` string me convert karna zaroori hai."
        },
        {
          type: "predict",
          prompt: "Is logging setup par kaun-kaun se messages print honge?",
          code: "import logging\nlogging.basicConfig(level=logging.WARNING)\nlogging.debug('A')\nlogging.info('B')\nlogging.warning('C')\nlogging.error('D')",
          options: ["Sirf C aur D", "A, B, C, D sab", "Sirf A aur B", "Sirf D"],
          answer: 0,
          explain: "Jab level WARNING set ho, toh sirf WARNING aur usse bade levels (WARNING, ERROR, CRITICAL) print hote hain."
        },
        {
          type: "fill",
          prompt: "Agar `eggs` aur `bacon` case-insensitive same hon (jaise 'Hi' aur 'hi'), toh AssertionError trigger karne ke liye blank bharo:",
          code: "assert eggs.____() != bacon.____(), 'Same strings!'",
          options: ["lower", "len", "str", "strip"],
          answer: 0,
          explain: "Dono ko `.lower()` (ya `.upper()`) karke compare karne se case difference khatam ho jata hai."
        },
        {
          type: "predict",
          prompt: "Debugger me aap ek function call line par ho. Aapko function ke andar line-by-line nahi dekhna, bas uska result chahiye. Kya click karoge?",
          code: "total = calculate_heavy_tax(price)  # <-- Debugger paused here",
          options: ["Step Over", "Step In", "Step Out", "Breakpoint Delete"],
          answer: 0,
          explain: "`Step Over` poore function ko ek baar me run karke seedha agli line par rukta hai."
        },
        {
          type: "fill",
          prompt: "Saare logging messages ko ek saath band karne ka best command?",
          code: "logging.disable(logging.____)",
          options: ["CRITICAL", "DEBUG", "INFO", "NONE"],
          answer: 0,
          explain: "`logging.disable(logging.CRITICAL)` CRITICAL aur usse niche ke saare levels disable kar deta hai."
        },
        {
          type: "bug",
          prompt: "User ne galat password type kiya. Kya `assert password == '1234'` lagana sahi design hai?",
          code: "password = input()\nassert password == '1234', 'Wrong password'",
          options: ["Nahi! User input errors ke liye if/else ya raise/try-except hota hai; assert sirf programmer bugs ke liye hai", "Haan, sabse best tarika hai", "assert input() ke saath syntax error deta hai", "Koi farq nahi padta"],
          answer: 0,
          explain: "Assertions developer bugs pakadne ke liye hain (`python -O` unhe hata sakta hai). User errors hamesha normal flow control ya exceptions se handle hote hain."
        }
        ,
        {
          type: "blocks",
          prompt: "Code Blocks Puzzle: Logging setup karke loop start log karne ka sahi order banao:",
          blocks: [
            "import logging",
            "logging.basicConfig(level=logging.DEBUG)",
            "logging.debug('Program shuru hua')"
          ],
          explain: "Pehle `import logging` -> phir `basicConfig(...)` se level set -> phir `logging.debug(...)` call!"
        }
      ],
      flashcards: [
        { front: "5 Logging levels low se high?", back: "DEBUG -> INFO -> WARNING -> ERROR -> CRITICAL." },
        { front: "assert vs raise Exception me farq?", back: "assert programmer ke logic bugs ke liye hota hai (disable ho sakta hai); raise user/runtime errors ke liye." },
        { front: "Step In vs Step Over vs Step Out?", back: "Step In: function ke andar jao. Step Over: function chalao par andar mat jao. Step Out: current function se bahar niklo." }
      ]
    }
);

window.ATBS_DATA.bossExam = [
    {
      type: "predict",
      prompt: "Boss Exam Q1: Output kya hoga?",
      code: "x = '5'\ny = 2\nprint(x * y + '0')",
      options: ["550", "100", "TypeError", "70"],
      answer: 0,
      explain: "'5' * 2 = '55', aur '55' + '0' = '550'!"
    },
    {
      type: "bug",
      prompt: "Boss Exam Q2: Isme kya silent bug hai?",
      code: "choice = 'N'\nif choice == 'Y' or 'y':\n    print('Proceeding')",
      options: ["'y' hamesha True hai, toh 'N' par bhi 'Proceeding' print hoga", "SyntaxError", "choice int hona chahiye", "Koi bug nahi"],
      answer: 0,
      explain: "Hamesha dono side poora compare karo: `choice == 'Y' or choice == 'y'`."
    },
    {
      type: "predict",
      prompt: "Boss Exam Q3: Kitni baar 'Hi' print hoga?",
      code: "for i in range(1, 10, 3):\n    if i == 4:\n        continue\n    print('Hi')",
      options: ["2 baar", "3 baar", "4 baar", "9 baar"],
      answer: 0,
      explain: "range(1, 10, 3) -> 1, 4, 7. i=4 par continue skip hua, toh sirf i=1 aur i=7 par 'Hi' print hua (2 baar)."
    },
    {
      type: "predict",
      prompt: "Boss Exam Q4: Print output batao:",
      code: "def calc(n):\n    if n % 2 == 0:\n        return n // 2\n    print(3 * n + 1)\n\nprint(calc(3))",
      options: ["10\\nNone", "10", "1", "Error"],
      answer: 0,
      explain: "n=3 odd hai, toh `print(10)` chala, par `return` nahi tha isliye `calc(3)` ne `None` return kiya!"
    },
    {
      type: "predict",
      prompt: "Boss Exam Q5: Exception flow:",
      code: "try:\n    a = int('abc')\n    print('OK')\nexcept ValueError:\n    print('Bad')\nprint('End')",
      options: ["Bad\\nEnd", "OK\\nBad\\nEnd", "Sirf Bad", "Crash"],
      answer: 0,
      explain: "int('abc') par ValueError aaya -> 'OK' skip hua -> 'Bad' print hua -> program normal aage badh ke 'End' print kiya."
    },
    {
      type: "fill",
      prompt: "Boss Exam Q6: `assert spam >= 10` kab crash karega?",
      code: "spam = 9\nassert spam >= 10, 'Too small'",
      options: ["Turant AssertionError: Too small dega", "Kuch nahi karega", "spam ko 10 bana dega", "ValueError dega"],
      answer: 0,
      explain: "9 >= 10 False hai, isliye assert AssertionError raise karega."
    },
    {
      type: "predict",
      prompt: "Boss Exam Q7: Scope puzzle:",
      code: "val = 50\ndef change():\n    val = 10\nchange()\nprint(val)",
      options: ["50", "10", "Error", "None"],
      answer: 0,
      explain: "Bina `global val` ke function ke andar naya local `val` bana, bahar wala 50 hi raha."
    },
    {
      type: "predict",
      prompt: "Boss Exam Q8: What prints?",
      code: "print(round(abs(-7.894), 1))",
      options: ["7.9", "-7.9", "8.0", "7.8"],
      answer: 0,
      explain: "abs(-7.894) -> 7.894, phir round(7.894, 1) -> 7.9."
    }
  ];
