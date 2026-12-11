window.ATBS_DATA.chapters.push(
  {
    id: 6,
    title: "Ch 6: Lists, Tuples, References & Copy",
    badge: "List Ninja",
    estTime: "25 min",
    xpReward: 220,
    analogy: {
      title: "60-Second Desi Analogy: Train Bogies vs Sealed Dabba",
      text: "List ek train ki tarah hai jisme aap naye dabbe (`append`, `insert`) jod sakte ho, purane hata sakte ho (`del`, `remove`), aur andar ka samaan badal sakte ho (**Mutable**). Tuple ek sealed gift box hai — ek baar pack ho gaya toh badal nahi sakta (**Immutable**). Aur dhyan rakhna: List copy karne ke liye `b = a` likhne se nayi train nahi banti, dono variables **ek hi train** ki taraf ishara karte hain (**Reference**)!"
    },
    concepts: [
      {
        heading: "Indexing, Negative Indexes, Slicing & List Operators",
        points: [
          "List `['cat', 'bat', 'rat']` me index `0` se shuru hota hai; `-1` last item aur `-2` second-last deta hai.",
          "Slice `spam[1:4]` index `1` se `3` tak deta hai (4 excluded). `spam[:2]` start se 2 tak, `spam[1:]` end tak.",
          "`+` lists ko jodta hai (`[1,2] + ['A']`), `*` repeat karta hai (`['X']*3`), `del spam[2]` index delete karta hai.",
          "Multiple Assignment Trick: `size, color, sound = ['fat', 'gray', 'loud']` (variables ki ginti exact match honi chahiye!).",
          "`enumerate(list)` loop me index aur value dono ek saath deta hai; `random.choice()` & `random.shuffle()` random pick/shuffle karte hain."
        ],
        code: "items = ['pen', 'book', 'bag', 'lamp']\nprint(items[-1], items[1:3])   # lamp ['book', 'bag']\nfor i, item in enumerate(items):\n    print(i, item)"
      },
      {
        heading: "Methods, Sorting & Short-Circuiting (3rd Ed)",
        points: [
          "`append(x)` end me jodta hai; `insert(idx, x)` kisi bhi index par daalta hai; `remove(val)` pehli matching value hatata hai.",
          "`sort()` ASCIIbetical order me sort karta hai (pehle saare CAPITAL `'Z'`, phir small `'a'`). Normal A-Z sort ke liye `sort(key=str.lower)` use karo!",
          "3rd Ed Topic — **Short-Circuiting**: `and` me pehla `False` milte hi Python aage check nahi karta; `or` me pehla `True` milte hi ruk jata hai. Isse `len(x) > 0 and x[0] == 'a'` crash hone se bach jata hai!"
        ],
        code: "names = ['alice', 'Bob', 'carol']\nnames.sort(key=str.lower)   # ['alice', 'Bob', 'carol']\nspam = [1, 2]\nspam += [3]                 # Augmented assignment"
      },
      {
        heading: "Tuples, References & copy() vs deepcopy()",
        points: [
          "Tuple `('hello', 42)` immutable hota hai. **Single-item tuple** me trailing comma mandatory hai: `(42,)` (bina comma `(42)` sirf int hai!).",
          "`tuple(my_list)` aur `list(my_tuple)` aapas me convert karte hain.",
          "**References Trap**: `cheese = spam` karne par `cheese[0] = 'X'` karoge toh `spam[0]` bhi `'X'` ban jayega!",
          "`copy.copy(spam)` shallow copy banata hai; agar list ke ANDAR aur lists hain toh **`copy.deepcopy(spam)`** chahiye."
        ],
        code: "import copy\na = [[1, 2], [3, 4]]\nb = copy.deepcopy(a)\nb[0][0] = 99\nprint(a[0][0], b[0][0])  # 1 99 (a safe raha!)"
      }
    ],
    traps: [
      "Trap 1 (`spam = spam.append('x')` BUG!): `append()`, `insert()`, `remove()`, `sort()`, `reverse()` list ko in-place badalte hain aur `None` return karte hain! `spam = spam.sort()` likhne par `spam` gayab hokar `None` ban jayega.",
      "Trap 2 (`(42)` vs `(42,)`): `type((42))` `int` hota hai; 1-element tuple ke liye `(42,)` comma zaroori hai.",
      "Trap 3 (`sort()` on mixed types): `[1, 2, 'a'].sort()` se `TypeError` aata hai kyunki Python number aur string compare nahi kar sakta.",
      "Trap 4 (Reference sharing): `b = a` karke `b` modify karne se `a` bhi badal jata hai!"
    ],
    practiceQA: [
      { q: "spam = [2, 4, 6, 8, 10] me 3rd value ko 'hello' kaise banayenge?", a: "`spam[2] = 'hello'` (index 0 se start hota hai, isliye 3rd value index 2 par hai)." },
      { q: "append() aur insert() me kya farq hai?", a: "append() sirf list ke END me add karta hai; insert(index, val) kisi bhi position par add kar sakta hai." },
      { q: "copy.copy() aur copy.deepcopy() me kya farq hai?", a: "copy() sirf outer list copy karta hai; agar list ke andar nested lists hain toh deepcopy() unhe bhi duplicate karta hai." },
      { q: "Single value 42 wala tuple kaise likhte hain?", a: "`(42,)` — trailing comma mandatory hai." }
    ],
    codeLab: {
      hasMissionTest: true,
      title: "Mission 6: Comma Code (Book Classic)",
      desc: "`comma_code(items)` likho jo ek list ko readable string me badle:\n- `['apples', 'bananas', 'tofu', 'cats']` -> `'apples, bananas, tofu, and cats'`\n- `['apples']` -> `'apples'`\n- `[]` -> `''` (empty string)",
      starterCode: "def comma_code(items):\n    # Empty list, 1 item, aur multiple items handle karo\n    pass\n\nprint(comma_code(['apples', 'bananas', 'tofu', 'cats']))",
      hint: "Agar `len(items) == 0` -> `''`; agar `1` -> `items[0]`; warna `', '.join(items[:-1]) + ', and ' + items[-1]`!",
      solution: "def comma_code(items):\n    if not items:\n        return ''\n    if len(items) == 1:\n        return str(items[0])\n    return ', '.join(str(x) for x in items[:-1]) + ', and ' + str(items[-1])\n\nprint(comma_code(['apples', 'bananas', 'tofu', 'cats']))"
    },
    games: [
      {
        type: "predict",
        prompt: "Output guess karo (Appendix B classic!):",
        code: "spam = ['a', 'b', 'c', 'd']\nprint(spam[int(int('3' * 2) // 11)])",
        options: ["'d'", "'c'", "Error", "'33'"],
        answer: 0,
        explain: "'3' * 2 -> '33' -> int('33') = 33 -> 33 // 11 = 3 -> spam[3] = 'd'!"
      },
      {
        type: "bug",
        prompt: "Is code me `None` print kyu hua?",
        code: "nums = [3, 1, 2]\nnums = nums.sort()\nprint(nums)",
        options: ["sort() list ko in-place badalta hai aur None return karta hai", "nums tuple hona chahiye", "SyntaxError", "sort() sirf strings ke liye hai"],
        answer: 0,
        explain: "`nums.sort()` directly likho, `nums =` mat lagao! `append()`, `remove()`, `sort()` sab `None` return karte hain."
      },
      {
        type: "predict",
        prompt: "Reference trap! Output kya hoga?",
        code: "a = [10, 20, 30]\nb = a\nb[1] = 99\nprint(a)",
        options: ["[10, 99, 30]", "[10, 20, 30]", "[99, 20, 30]", "Error"],
        answer: 0,
        explain: "`b = a` se copy nahi banti, dono variables same list reference share karte hain! Copy ke liye `copy.copy(a)` chahiye."
      },
      {
        type: "fill",
        prompt: "Single-value tuple banane ke liye kya missing hai?",
        code: "single = (42____)",
        options: [",", ";", ".", ":"],
        answer: 0,
        explain: "Trailing comma `(42,)` lagana mandatory hai warna Python ise integer `42` samajhta hai."
      },
      {
        type: "predict",
        prompt: "Slice `[0:2]` kya dega?",
        code: "bacon = [3.14, 'cat', 11, 'cat', True]\nprint(bacon[:2])",
        options: ["[3.14, 'cat']", "[3.14, 'cat', 11]", "['cat', 11]", "[3.14]"],
        answer: 0,
        explain: "`[:2]` index 0 aur 1 deta hai (index 2 excluded)."
      },
      {
        type: "blocks",
        prompt: "Code Blocks Puzzle: List ko safe deepcopy karke modify karne ka sahi order lagao:",
        blocks: [
          "import copy",
          "orig = [[1, 2], [3, 4]]",
          "cloned = copy.deepcopy(orig)",
          "cloned[0][0] = 99"
        ],
        explain: "Nested list ko safely duplicate karne ke liye `copy.deepcopy()` zaroori hai."
      }
    ],
    flashcards: [
      { front: "Mutable vs Immutable data types?", back: "Mutable (List) badal sakta hai; Immutable (Tuple, String) ek baar banne ke baad change nahi ho sakta." },
      { front: "del statement vs remove() method?", back: "`del spam[2]` index se hatata hai; `spam.remove('cat')` pehli matching value se hatata hai." },
      { front: "Short-Circuiting kya hota hai?", back: "`and` me pehla False ya `or` me pehla True milte hi Python baaki condition evaluate nahi karta." }
    ]
  },
  {
    id: 7,
    title: "Ch 7: Dictionaries & Structuring Data",
    badge: "Data Keeper",
    estTime: "22 min",
    xpReward: 240,
    analogy: {
      title: "60-Second Desi Analogy: Dukan ki Rate-List Diary",
      text: "List me samaan number-line (0, 1, 2) se milta hai. Dictionary ek rate-list diary hai jahan aap seedha naam (`key`) bol kar rate (`value`) nikalte ho: `rates['chai'] -> 15`. Chahe order kuch bhi ho, `{'a': 1, 'b': 2} == {'b': 2, 'a': 1}` hamesha `True` hota hai!"
    },
    concepts: [
      {
        heading: "Keys, Values, Items & KeyError Prevention",
        points: [
          "Dictionary curly braces `{}` se banti hai: `my_cat = {'size': 'fat', 'color': 'gray'}`.",
          "Missing key seedha `my_cat['age']` karne par `KeyError` crash deta hai! Safe tarika: **`my_cat.get('age', 0)`**.",
          "`keys()`, `values()`, aur `items()` dict-view objects return karte hain (loop chalane ya `list(...)` banane ke liye best).",
          "`'cat' in spam` sirf **keys** me check karta hai! Values check karne ke liye `'cat' in spam.values()` likho."
        ],
        code: "picnic = {'apples': 5, 'cups': 2}\nprint('Apples:', picnic.get('apples', 0))\nprint('Eggs:', picnic.get('eggs', 0))   # Crash nahi, 0 dega!"
      },
      {
        heading: "setdefault() & Pretty Printing (pprint)",
        points: [
          "`spam.setdefault('color', 'black')` tabhi `'black'` set karega jab `'color'` key pehle se exist NA karti ho! Character counting loops me super useful.",
          "`import pprint` -> `pprint.pprint(big_dict)` nested dictionary ko saaf sundar format me print karta hai."
        ],
        code: "count = {}\nfor ch in 'banana':\n    count.setdefault(ch, 0)\n    count[ch] += 1\nprint(count)  # {'b': 1, 'a': 3, 'n': 2}"
      },
      {
        heading: "Modeling Real-World Data (3rd Ed Chessboard & Nested Dicts)",
        points: [
          "3rd Edition me Chessboard ko dictionary (`{'1h': 'bking', '6c': 'wqueen'}`) aur nested dicts (`all_guests['Alice']['apples']`) se model kiya gaya hai.",
          "Practice Programs: **Chess Dictionary Validator** (har player max 16 pieces, 1 king, valid square `'1a'`..`'8h'`), **Fantasy Game Inventory**, aur **Loot-to-Dict Conversion**."
        ],
        code: "guests = {'Alice': {'apples': 5, 'cups': 2}, 'Bob': {'apples': 3}}\ntotal_apples = sum(v.get('apples', 0) for v in guests.values())"
      }
    ],
    traps: [
      "Trap 1 (`KeyError`): `d['missing']` crash karta hai. Hamesha `d.get('missing', default)` ya `if 'missing' in d:` use karo.",
      "Trap 2 (`'val' in d`): Ye sirf **keys** check karta hai, values nahi! Value check ke liye `'val' in d.values()` likho.",
      "Trap 3 (Order equality): Lists `[1, 2] == [2, 1]` `False` hai, par Dicts `{'a': 1, 'b': 2} == {'b': 2, 'a': 1}` `True` hai!"
    ],
    practiceQA: [
      { q: "Empty dictionary kaise likhte hain?", a: "`{}` (two curly brackets)." },
      { q: "'cat' in spam aur 'cat' in spam.values() me kya farq hai?", a: "`'cat' in spam` check karta hai ki `'cat'` key hai ya nahi; `spam.values()` check karta hai ki kisi key ki value `'cat'` hai ya nahi." },
      { q: "Agar key na ho toh default value set karne ka 1-line method?", a: "`spam.setdefault('color', 'black')`." }
    ],
    codeLab: {
      hasMissionTest: true,
      title: "Mission 7: Fantasy Game Loot Merger",
      desc: "`add_to_inventory(inventory, added_items)` likho:\n- `inventory` ek dict hai (e.g. `{'gold coin': 42, 'rope': 1}`)\n- `added_items` ek list hai (e.g. `['gold coin', 'dagger', 'gold coin']`)\n- Updated `inventory` dict return karo (original counts me naya loot add karke).",
      starterCode: "def add_to_inventory(inventory, added_items):\n    # setdefault ya get() use karke items count badhao\n    return inventory\n\ninv = {'gold coin': 42, 'rope': 1}\nprint(add_to_inventory(inv, ['gold coin', 'dagger', 'gold coin']))",
      hint: "`for item in added_items: inventory[item] = inventory.get(item, 0) + 1`!",
      solution: "def add_to_inventory(inventory, added_items):\n    for item in added_items:\n        inventory.setdefault(item, 0)\n        inventory[item] += 1\n    return inventory\n\ninv = {'gold coin': 42, 'rope': 1}\nprint(add_to_inventory(inv, ['gold coin', 'dagger', 'gold coin']))"
    },
    games: [
      {
        type: "predict",
        prompt: "Comparison ka result kya hoga?",
        code: "d1 = {'a': 1, 'b': 2}\nd2 = {'b': 2, 'a': 1}\nprint(d1 == d2, [1, 2] == [2, 1])",
        options: ["True False", "True True", "False False", "False True"],
        answer: 0,
        explain: "Dictionaries ke key-value pairs match hon toh order matter nahi karta (True); Lists me order zaroori hai (False)."
      },
      {
        type: "bug",
        prompt: "Is code me crash kyu hoga aur fix kya hai?",
        code: "stock = {'pen': 10}\nprint(stock['pencil'])",
        options: ["KeyError! Fix: stock.get('pencil', 0)", "IndexError", "ValueError", "Koi error nahi, None aayega"],
        answer: 0,
        explain: "Missing key ko `[]` se access karne par `KeyError` aata hai. Safe lookup ke liye `.get('pencil', 0)` use karo."
      },
      {
        type: "predict",
        prompt: "`setdefault` ke baad `picnic['cups']` kya hoga?",
        code: "picnic = {'cups': 2}\npicnic.setdefault('cups', 10)\npicnic.setdefault('plates', 5)\nprint(picnic['cups'], picnic['plates'])",
        options: ["2 5", "10 5", "2 None", "10 None"],
        answer: 0,
        explain: "`setdefault` sirf TAB set karta hai jab key missing ho. `'cups'` pehle se 2 tha toh 2 hi raha; `'plates'` naya 5 ban gaya."
      },
      {
        type: "fill",
        prompt: "Check karne ke liye ki `'cat'` dict `spam` ki kisi VALUE me hai ya nahi:",
        code: "'cat' in spam.____()",
        options: ["values", "keys", "get", "setdefault"],
        answer: 0,
        explain: "`'cat' in spam` sirf keys check karta hai; values check karne ke liye `spam.values()` lagana padta hai."
      },
      {
        type: "blocks",
        prompt: "Code Blocks Puzzle: String ke har character ki ginti dict me store karo:",
        blocks: [
          "counts = {}",
          "for ch in 'hello':",
          "    counts.setdefault(ch, 0)",
          "    counts[ch] += 1"
        ],
        explain: "Pehle empty dict -> loop har char par -> setdefault(ch, 0) -> count += 1!"
      }
    ],
    flashcards: [
      { front: "Dict me missing key check karne ka crash-free tarika?", back: "`d.get('key', default_val)`." },
      { front: "`d.keys()`, `d.values()`, `d.items()` kya dete hain?", back: "Keys list-view, Values list-view, aur `(key, value)` tuples ka view." },
      { front: "`pprint.pprint()` ka kya kaam hai?", back: "Bade ya nested dictionaries ko saaf, readable, sorted format me print karna." }
    ]
  },
  {
    id: 8,
    title: "Ch 8: Strings & Text Editing",
    badge: "Text Smith",
    estTime: "22 min",
    xpReward: 220,
    analogy: {
      title: "60-Second Desi Analogy: Text Formatting Workshop",
      text: "Real automation me 70% kaam text saaf karne ka hota hai — extra spaces hatana (`strip`), naam uppercase/title me lana, comma-separated line todna (`split`), ya clean bill table align karna (`rjust`, `ljust`, `center`). Strings bilkul list ki tarah slice hoti hain, bas unhe in-place edit nahi kar sakte (Immutable)!"
    },
    concepts: [
      {
        heading: "Escape Characters, Raw Strings, F-Strings & Slicing",
        points: [
          "Escape chars: `\\n` (newline), `\\t` (tab), `\\\\` (backslash), `\\'` / `\\\"`.",
          "Raw string `r'C:\\Users\\Boss'` saare backslashes ko literal rakhta hai — Windows paths aur Regex me best!",
          "F-Strings `f'Total: {price:.2f}'` modern aur fastest tarika hai (`%s` aur `.format()` purane alternatives hain).",
          "Indexing & Slicing: `'Hello, world!'[:5]` -> `'Hello'`; `'Hello, world!'[7:]` -> `'world!'`."
        ],
        code: "s = 'Hello, world!'\nprint(s[0:5], s[-6:])       # Hello world!\nprint(r'C:\\new_folder\\test') # \\n newline nahi banega"
      },
      {
        heading: "Powerful String Methods (Must-Know Toolkit)",
        points: [
          "Case: `upper()`, `lower()`, `isupper()`, `islower()`. Validation: `isalpha()`, `isalnum()`, `isdecimal()`, `isspace()`, `istitle()`.",
          "Start/End: `startswith('Hello')`, `endswith('.pdf')`.",
          "Split/Join: `'a,b,c'.split(',')` -> `['a','b','c']`; `'-'.join(['a','b'])` -> `'a-b'`.",
          "Align & Trim: `rjust(10)`, `ljust(10, '-')`, `center(20, '=')`; `strip()`, `lstrip()`, `rstrip()` (extra spaces ya chars hatane ke liye).",
          "Unicode & Clipboard: `ord('A') -> 65`, `chr(65) -> 'A'`; `pyperclip.copy()` / `pyperclip.paste()` clipboard automation ke liye."
        ],
        code: "print('  Boss  '.strip().upper())      # 'BOSS'\nprint('25'.rjust(5, '0'))              # '00025'\nprint(' '.join(['Python', 'Rocks']))   # 'Python Rocks'"
      }
    ],
    traps: [
      "Trap 1 (`s.upper()` doesn't change `s`!): Strings immutable hain — `s.upper()` nayi string return karta hai. Update karne ke liye `s = s.upper()` likhna zaroori hai!",
      "Trap 2 (`strip('ampS')` order): `strip('ampS')` end/start se `'a'`, `'m'`, `'p'`, `'S'` kisi bhi order me tab tak hatata hai jab tak koi aur letter na mile — ye substring nahi, character-set hatata hai!",
      "Trap 3 (`'123'.isdecimal()` vs `isalpha()`): `'Hello123'.isalpha()` `False` hota hai; `isalnum()` `True` hota hai."
    ],
    practiceQA: [
      { q: "'Hello, world!'[1], [0:5], [:5], [3:] kya denge?", a: "`'e'`, `'Hello'`, `'Hello'`, `'lo, world!'`." },
      { q: "'Remember, remember, the fifth of November.'.split() kya dega?", a: "`['Remember,', 'remember,', 'the', 'fifth', 'of', 'November.']`." },
      { q: "'-'.join('There can only be one.'.split()) kya dega?", a: "`'There-can-only-be-one.'`." },
      { q: "Whitespace left aur right se hatane wale methods?", a: "`lstrip()` (left) aur `rstrip()` (right), dono side ke liye `strip()`." }
    ],
    codeLab: {
      hasMissionTest: true,
      title: "Mission 8: Clean Table Formatter & Validator",
      desc: "1) `format_price_row(item, price)`: `item` ko left-justify `15` width me (`ljust(15, '.')`) aur `f'Rs {price:.2f}'` ko right-justify `10` width me jodo.\n2) `clean_username(raw)`: whitespace `strip()` karo aur lowercase return karo; agar empty ya non-alphanumeric (`not isalnum()`) ho toh `'INVALID'` return karo.",
      starterCode: "def format_price_row(item, price):\n    # ljust(15, '.') + rjust(10)\n    pass\n\ndef clean_username(raw):\n    # strip() + lower() + isalnum() check\n    pass\n\nprint(format_price_row('Chai', 15))\nprint(clean_username('  Boss07  '))",
      hint: "`item.ljust(15, '.') + f'Rs {price:.2f}'.rjust(10)` aur `u = raw.strip().lower(); return u if u.isalnum() else 'INVALID'`.",
      solution: "def format_price_row(item, price):\n    return item.ljust(15, '.') + f'Rs {price:.2f}'.rjust(10)\n\ndef clean_username(raw):\n    u = raw.strip().lower()\n    return u if u.isalnum() else 'INVALID'\n\nprint(format_price_row('Chai', 15))\nprint(clean_username('  Boss07  '))"
    },
    games: [
      {
        type: "predict",
        prompt: "Output kya aayega?",
        code: "print('Hello'.upper().isupper(), 'Hello'.upper().lower())",
        options: ["True hello", "False hello", "True HELLO", "Error"],
        answer: 0,
        explain: "'Hello'.upper() -> 'HELLO', uspar .isupper() -> True; aur .lower() -> 'hello'."
      },
      {
        type: "predict",
        prompt: "Join & Split combo ka output batao:",
        code: "print('-'.join('One Two Three'.split()))",
        options: ["One-Two-Three", "['One', 'Two', 'Three']", "O-n-e...", "Error"],
        answer: 0,
        explain: "`.split()` space par tod ke `['One', 'Two', 'Three']` banata hai, phir `'-'.join(...)` dash se jod deta hai."
      },
      {
        type: "bug",
        prompt: "`name` capital me kyu nahi print hua?",
        code: "name = 'veda'\nname.upper()\nprint(name)",
        options: ["Strings immutable hain; name = name.upper() assign karna zaroori hai", "upper() sirf 1 letter capital karta hai", "SyntaxError", "pyperclip import nahi kiya"],
        answer: 0,
        explain: "`.upper()` original string nahi badalta, nayi string return karta hai. `name = name.upper()` likho."
      },
      {
        type: "fill",
        prompt: "Windows path me `\\n` ko newline banne se rokne ke liye string ke aage kya lagayein?",
        code: "path = ____'C:\\new\\notes.txt'",
        options: ["r", "f", "s", "u"],
        answer: 0,
        explain: "Raw string `r'...'` backslash escapes ko ignore karta hai."
      },
      {
        type: "blocks",
        prompt: "Code Blocks Puzzle: Messy email line ko clean lowercase username me badlo:",
        blocks: [
          "raw = '  BOSS_User  '",
          "cleaned = raw.strip().lower()",
          "parts = cleaned.split('_')",
          "print('-'.join(parts))"
        ],
        explain: "strip() -> lower() -> split('_') -> '-'.join() clean pipeline hai!"
      }
    ],
    flashcards: [
      { front: "ord('A') aur chr(65) kya karte hain?", back: "`ord()` character ka Unicode code number deta hai (65); `chr()` number se character banata hai ('A')." },
      { front: "`rjust()`, `ljust()`, `center()` kis kaam aate hain?", back: "Text ko fixed width me right, left, ya center align (pad) karne ke liye — tables print karne me best!" },
      { front: "`pyperclip` module kya karta hai?", back: "`pyperclip.copy()` aur `pyperclip.paste()` system clipboard se text copy/paste karta hai." }
    ]
  },
  {
    id: 9,
    title: "Ch 9: Regular Expressions (Regex) & Humre",
    badge: "Pattern Hunter",
    estTime: "30 min",
    xpReward: 300,
    analogy: {
      title: "60-Second Desi Analogy: X-Ray Text Scanner",
      text: "Normal `in` ya `find()` sirf exact shabd dhoondh sakta hai (jaise `'98110'`). Par agar aapko 50-page document se **saare phone numbers, emails, ya dates** nikalne hon (jinka exact text aapko nahi pata, sirf *pattern* pata hai jaise `10 digits` ya `name@domain.com`), toh **Regex** aapka super-fast X-ray scanner hai!"
    },
    concepts: [
      {
        heading: "Regex Core Workflow: compile, search, group, findall",
        points: [
          "`import re` -> `pat = re.compile(r'\\d{3}-\\d{3}-\\d{4}')` (hamesha raw string `r'...'` use karo!).",
          "`mo = pat.search(text)` pehla Match object deta hai (ya `None` agar na mile); `mo.group()` matched string deta hai.",
          "Parentheses `( )` groups banate hain: `mo.group(1)`, `mo.group(2)`, `mo.group(0)` (poora match).",
          "`pat.findall(text)`: Agar groups NA hon toh list of strings deta hai; agar groups HON toh list of tuples deta hai!"
        ],
        code: "import re\np = re.compile(r'(\\d{3})-(\\d{4})')\nmo = p.search('Call 555-1234 now')\nprint(mo.group(), mo.group(1), mo.group(2))"
      },
      {
        heading: "Quantifiers, Character Classes & Greedy vs Non-Greedy",
        points: [
          "`?` = 0 or 1 (optional); `*` = 0 or more; `+` = 1 or more; `{3}` = exact 3; `{3,5}` = 3 se 5.",
          "**Greedy vs Non-Greedy**: `(Ha){3,5}` sabse lamba (`HaHaHaHaHa`) pakadta hai; `(Ha){3,5}?` ya `.*?` sabse chhota (non-greedy) pakadta hai!",
          "Shorthands: `\\d` (digit), `\\w` (word char: letter/digit/`_`), `\\s` (space/tab/newline). Capital `\\D`, `\\W`, `\\S` inka ulta hain!",
          "Anchors: `^` (start of string) aur `$` (end of string). `[^aeiou]` negative class (vowels chhod kar sab)."
        ],
        code: "import re\nprint(re.findall(r'<.*?>', '<To serve> humans>'))  # ['<To serve>'] non-greedy!\nprint(re.sub(r'Agent \\w+', 'REDACTED', 'Agent Alice met Agent Bob'))"
      },
      {
        heading: "Flags (IGNORECASE, DOTALL, VERBOSE) & 3rd Ed 'Humre'",
        points: [
          "`re.IGNORECASE` (`re.I`): case ignore karta hai.",
          "`re.DOTALL`: `.` newline `\\n` ko bhi match karne lagta hai.",
          "`re.VERBOSE`: multi-line regex me spaces aur `# comments` likhne deta hai! Flags ko `|` se combine karte hain (`re.I | re.DOTALL | re.VERBOSE`).",
          "**3rd Edition Brand New — `humre` module**: Complex regex unreadable hote hain, isliye Al Sweigart ne `from humre import *` introduce kiya taaki English-jaisa readable regex likha ja sake!"
        ],
        code: "import re\nphone_re = re.compile(r'''(\n    (\\d{3}|\\(\\d{3}\\))?   # area code\n    (\\s|-|\\.)?            # separator\n    (\\d{3})-(\\d{4})       # main number\n)''', re.VERBOSE)"
      }
    ],
    traps: [
      "Trap 1 (Missing `r''` raw string): `re.compile('\\d')` me warning/bug aa sakta hai; regex ke aage hamesha `r'...'` lagao.",
      "Trap 2 (`mo.group()` on `None`): Agar pattern match na ho toh `search()` `None` deta hai — `if mo:` check kiye bina `mo.group()` karne par `AttributeError` crash aata hai!",
      "Trap 3 (`findall()` with groups): Agar pattern me `( )` groups hain toh `findall()` strings ki jagah tuples ki list return karega!",
      "Trap 4 (`.` dot forgot to escape): Literal dot `.` match karne ke liye `\\.` likho, warna `.` kisi bhi character ko match kar lega."
    ],
    practiceQA: [
      { q: "Regex objects kaunsa function banata hai aur raw strings kyu use karte hain?", a: "`re.compile()` Regex object banata hai; raw strings `r'...'` isliye taaki backslashes (`\\d`) escape na karne padein." },
      { q: ".* aur .*? me kya antar hai?", a: "`.*` greedy match hai (zyada se zyada pakadta hai); `.*?` non-greedy hai (sabse chhote match par ruk jata hai)." },
      { q: "re.sub() example: re.compile(r'Agent \\w+').sub('X', ...) kya karta hai?", a: "Matched pattern ko replacement string (`'X'`) se replace kar deta hai." }
    ],
    codeLab: {
      hasMissionTest: true,
      title: "Mission 9: Strong Password & Email Extractor",
      desc: "1) `extract_emails(text)`: `re.findall()` se text ke saare emails list me return karo (pattern: `[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}`).\n2) `is_strong_password(pw)`: Book Practice Program! Return `True` sirf tab jab `len(pw) >= 8`, kam se kam 1 uppercase (`[A-Z]`), 1 lowercase (`[a-z]`), aur 1 digit (`\\d`) ho.",
      starterCode: "import re\n\ndef extract_emails(text):\n    # re.findall use karo\n    pass\n\ndef is_strong_password(pw):\n    # Length + Upper + Lower + Digit check karo\n    pass\n\nprint(extract_emails('Mail boss@test.com or hr@co.in'))\nprint(is_strong_password('Pass1234'), is_strong_password('weak'))",
      hint: "`bool(re.search(r'[A-Z]', pw)) and bool(re.search(r'[a-z]', pw)) and bool(re.search(r'\\d', pw)) and len(pw) >= 8`.",
      solution: "import re\n\ndef extract_emails(text):\n    return re.findall(r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}', text)\n\ndef is_strong_password(pw):\n    if len(pw) < 8:\n        return False\n    return all([\n        re.search(r'[A-Z]', pw),\n        re.search(r'[a-z]', pw),\n        re.search(r'\\d', pw)\n    ])\n\nprint(extract_emails('Mail boss@test.com or hr@co.in'))\nprint(is_strong_password('Pass1234'), is_strong_password('weak'))"
    },
    games: [
      {
        type: "predict",
        prompt: "Greedy vs Non-Greedy! `findall` kya return karega?",
        code: "import re\ntext = '<a> and <b>'\nprint(re.findall(r'<.*?>', text))",
        options: ["['<a>', '<b>']", "['<a> and <b>']", "['a', 'b']", "[]"],
        answer: 0,
        explain: "`.*?` non-greedy hai — pehla `>` milte hi ruk jata hai, isliye 2 alag tags `['<a>', '<b>']` mile!"
      },
      {
        type: "bug",
        prompt: "Agar text me number na mile toh line 3 crash kyu hogi?",
        code: "import re\nmo = re.search(r'\\d+', 'No numbers here')\nprint(mo.group())",
        options: ["Match na milne par mo None hota hai -> AttributeError on mo.group()", "SyntaxError in regex", "findall use karna mandatory hai", "re.search string nahi leta"],
        answer: 0,
        explain: "Hamesha `if mo:` check karo pehle, kyunki match na hone par `search()` `None` return karta hai."
      },
      {
        type: "predict",
        prompt: "`re.sub()` output kya hoga? (Book Appendix B!)",
        code: "import re\nr = re.compile(r'\\d+')\nprint(r.sub('X', '12 drummers, 11 pipers'))",
        options: ["X drummers, X pipers", "12 drummers, X pipers", "XX drummers, XX pipers", "Error"],
        answer: 0,
        explain: "`\\d+` poore number `'12'` aur `'11'` ko ek-ek match manta hai aur `'X'` se replace karta hai."
      },
      {
        type: "fill",
        prompt: "Lowercase letters aur digits match karne wala character class?",
        code: "pattern = r'[____]+'",
        options: ["a-z0-9", "a-Z", "\\D", "^a-z"],
        answer: 0,
        explain: "`[a-z0-9]` ya `[0-9a-z]` lowercase letters aur digits match karta hai."
      },
      {
        type: "blocks",
        prompt: "Code Blocks Puzzle: Safe regex search aur match print karne ka order lagao:",
        blocks: [
          "import re",
          "pat = re.compile(r'\\d{4}')",
          "mo = pat.search('Pin: 4820')",
          "if mo: print(mo.group())"
        ],
        explain: "Import -> compile -> search -> `if mo:` check ke baad `mo.group()`!"
      }
    ],
    flashcards: [
      { front: "`?`, `*`, `+`, `{3,5}` ka matlab?", back: "`?` (0 or 1), `*` (0+), `+` (1+), `{3,5}` (3 se 5 baar)." },
      { front: "`\\d`, `\\w`, `\\s` aur unke capitals `\\D`, `\\W`, `\\S`?", back: "Small = digit/word/space. Capital = NOT digit / NOT word / NOT space." },
      { front: "`humre` module (3rd Ed) kyu banaya gaya?", back: "Complex regex ko human-readable Python functions me likhne ke liye." }
    ]
  },
  {
    id: 10,
    title: "Ch 10: Reading & Writing Files (Pathlib & Shelve)",
    badge: "File Master",
    estTime: "24 min",
    xpReward: 240,
    analogy: {
      title: "60-Second Desi Analogy: Permanent Register vs RAM Chalkboard",
      text: "Variables sirf RAM ke chalkboard par likhe hote hain — program band hote hi sab mit jata hai! Files hard drive ka pakka register hain. `pathlib.Path` ek smart GPS hai jo Windows (`\\`) aur Mac/Linux (`/`) ke path differences apne aap handle kar leta hai!"
    },
    concepts: [
      {
        heading: "pathlib.Path: Modern Paths & Glob",
        points: [
          "`from pathlib import Path` -> `/` operator se paths jodo: `Path('C:/Users') / 'Boss' / 'notes.txt'` (kam se kam left side `Path` object hona chahiye!).",
          "`Path.cwd()` current working directory deta hai; `Path.home()` user ka home folder.",
          "Path parts: `p.anchor`, `p.parent`, `p.name`, `p.stem` (bina extension naam), `p.suffix` (`.txt`).",
          "`list(Path('.').glob('*.txt'))` kisi pattern ki saari files dhoondh leta hai.",
          "`p.exists()`, `p.is_file()`, `p.is_dir()`, `p.mkdir(parents=True, exist_ok=True)`."
        ],
        code: "from pathlib import Path\np = Path('C:/Users/Boss/report.xlsx')\nprint(p.stem, p.suffix, p.parent)  # report .xlsx C:\\Users\\Boss"
      },
      {
        heading: "Reading/Writing Files, with Statement & shelve",
        points: [
          "Quickest 1-liners: `p.write_text('Hello!')` aur `p.read_text()`.",
          "Classic `with open('file.txt', 'r', encoding='utf-8') as f:` — `with` block khatam hote hi file automatically close ho jati hai!",
          "Modes: `'r'` (read), `'w'` (write — **purana data mita ke naya likhta hai!**), `'a'` (append — end me jodta hai).",
          "`read()` poori file ek string me deta hai; `readlines()` lines ki list deta hai.",
          "**`shelve` module**: Python variables (lists, dicts) ko binary file me dictionary ki tarah save aur baad me wapas load karne ke liye (`shelve.open('mydata')`)."
        ],
        code: "import shelve\nwith shelve.open('settings') as db:\n    db['cats'] = ['Zophie', 'Pooka']\nwith open('log.txt', 'a', encoding='utf-8') as f:\n    f.write('Line added\\n')"
      }
    ],
    traps: [
      "Trap 1 (`'C:/Users' / 'Al'` TypeError!): Do strings ko `/` se divide nahi kar sakte! Pehle string ko `Path('C:/Users') / 'Al'` banao.",
      "Trap 2 (`'w'` mode overwrite): Existing file ko `'w'` mode me kholte hi uska purana content **turant erase** ho jata hai! Jodna ho toh `'a'` (append) use karo.",
      "Trap 3 (`Windows UnicodeDecodeError`): Windows par Hindi/emoji/special symbols wali file kholte waqt hamesha `encoding='utf-8'` pass karo."
    ],
    practiceQA: [
      { q: "Relative path aur Absolute path me kya farq hai?", a: "Absolute path root (`C:\\` ya `/`) se start hota hai; Relative path current working directory ke hisaab se hota hai." },
      { q: "`.` aur `..` folders kya darshate hain?", a: "`.` current folder hai, aur `..` parent (ek level upar wala) folder hai." },
      { q: "`'r'`, `'w'`, `'a'` modes me kya antar hai?", a: "`'r'` read, `'w'` overwrite write, `'a'` append (end me jodna)." },
      { q: "`read()` aur `readlines()` me kya farq hai?", a: "`read()` poori file ko ek single string me deta hai; `readlines()` har line ki ek list of strings deta hai." }
    ],
    codeLab: {
      hasMissionTest: true,
      title: "Mission 10: Path Inspector & Line Counter",
      desc: "1) `path_info(filepath_str)`: `Path(filepath_str)` use karke tuple `(stem, suffix, parent_name)` return karo (e.g. `'data/sales.csv'` -> `('sales', '.csv', 'data')`).\n2) `count_matching_lines(text, keyword)`: multi-line string `text` me kitni lines me `keyword` (case-insensitive) aata hai uska count return karo.",
      starterCode: "from pathlib import Path\n\ndef path_info(filepath_str):\n    # Path() ke .stem, .suffix, .parent.name use karo\n    pass\n\ndef count_matching_lines(text, keyword):\n    # splitlines() + lower() use karo\n    pass\n\nprint(path_info('data/sales.csv'))\nprint(count_matching_lines('Error 1\\nAll ok\\nerror 2', 'error'))",
      hint: "`p = Path(filepath_str); return (p.stem, p.suffix, p.parent.name)`.",
      solution: "from pathlib import Path\n\ndef path_info(filepath_str):\n    p = Path(filepath_str)\n    return (p.stem, p.suffix, p.parent.name)\n\ndef count_matching_lines(text, keyword):\n    kw = keyword.lower()\n    return sum(1 for line in text.splitlines() if kw in line.lower())\n\nprint(path_info('data/sales.csv'))\nprint(count_matching_lines('Error 1\\nAll ok\\nerror 2', 'error'))"
    },
    games: [
      {
        type: "bug",
        prompt: "Line 2 par `TypeError` kyu aayega?",
        code: "from pathlib import Path\nfull = 'C:/Users' / 'Boss'\nprint(full)",
        options: ["Dono sides strings hain; left side Path('C:/Users') hona chahiye", "Slash ulta hai", "Path import galat hai", "Windows par '/' nahi chalta"],
        answer: 0,
        explain: "`Path('C:/Users') / 'Boss'` sahi hai — `/` operator tabhi path jodta hai jab kam se kam ek side `Path` object ho."
      },
      {
        type: "predict",
        prompt: "File me final text kya bachega?",
        code: "from pathlib import Path\n# Suppose notes.txt had 'Old Data'\nwith open('notes.txt', 'w') as f:\n    f.write('New')",
        options: ["Sirf 'New' ('Old Data' mit jayega)", "'Old DataNew'", "'NewOld Data'", "Error aayega"],
        answer: 0,
        explain: "`'w'` mode existing file ka poora purana content overwrite kar deta hai!"
      },
      {
        type: "fill",
        prompt: "`C:\\bacon\\eggs\\spam.txt` ka `stem` aur `suffix` kya honge?",
        code: "p = Path(r'C:\\bacon\\eggs\\spam.txt')\n# p.stem -> 'spam', p.suffix -> ____",
        options: ["'.txt'", "'txt'", "'spam.txt'", "'eggs'"],
        answer: 0,
        explain: "`.suffix` dot sahit file extension deta hai (`'.txt'`)."
      },
      {
        type: "blocks",
        prompt: "Code Blocks Puzzle: Safe `with` statement se file read karne ka sahi code banao:",
        blocks: [
          "from pathlib import Path",
          "p = Path('data.txt')",
          "with open(p, 'r', encoding='utf-8') as f:",
          "    lines = f.readlines()"
        ],
        explain: "`with open(...) as f:` file ko kaam hote hi automatically close kar deta hai."
      }
    ],
    flashcards: [
      { front: "`Path.cwd()` aur `Path.home()` kya dete hain?", back: "Current working directory aur user ka home folder path." },
      { front: "`with open(...)` use karne ka fayda?", back: "Error aane par bhi file automatically safely close ho jati hai." },
      { front: "`shelve` module kis kaam aata hai?", back: "Python lists/dicts ko disk par dictionary-style binary file me save & reload karne ke liye." }
    ]
  },
  {
    id: 11,
    title: "Ch 11: Organizing Files (shutil, send2trash, zipfile)",
    badge: "Folder Boss",
    estTime: "22 min",
    xpReward: 240,
    analogy: {
      title: "60-Second Desi Analogy: Office Housekeeping & ZIP Packing",
      text: "Roz 500 files ko haath se rename, backup folder me copy, ya ZIP banana thaka deta hai. `shutil` aapka mover/packer hai, `os.walk()` poore building ke har kamre (subfolders) me ghoomne wala guard hai, aur **`send2trash`** safety lock hai jo galti se permanent delete hone se bachata hai!"
    },
    concepts: [
      {
        heading: "Copying, Moving, Renaming & Safe Deleting",
        points: [
          "`shutil.copy(src, dst)`: ek file copy karta hai. `shutil.copytree(src_folder, dst_folder)`: poora folder + subfolders backup karta hai!",
          "`shutil.move(src, dst)`: file/folder ko move karta hai — aur agar `dst` naya filename hai toh **rename** bhi karta hai!",
          "**Danger Zone**: `os.unlink()` (1 file), `os.rmdir()` (empty folder), `shutil.rmtree()` (poora folder + sab kuch **PERMANENT DELETE** — Recycle Bin me nahi jata!).",
          "**Safe Delete**: `import send2trash` -> `send2trash.send2trash('file.txt')` Recycle Bin me bhejta hai (undo possible!)."
        ],
        code: "import shutil, send2trash\n# shutil.copytree('project', 'project_backup')\n# send2trash.send2trash('old_temp.txt')  # Safe!"
      },
      {
        heading: "Walking Directory Trees & ZIP Archives",
        points: [
          "`for folder, subfolders, filenames in os.walk('C:\\\\Folder'):` har folder aur uske andar ke saare subfolders par loop chalata hai.",
          "`import zipfile` -> `zipfile.ZipFile('backup.zip', 'w')` se naya ZIP banta hai (`'a'` se add, `'r'` se read).",
          "`z.namelist()` files dikhata hai; `z.extractall('out_dir')` extract karta hai.",
          "Tip: Permanent delete chalane se pehle hamesha `print()` dry-run karo (`# os.unlink(f)` commented rakh ke)!"
        ],
        code: "import zipfile\nwith zipfile.ZipFile('archive.zip', 'w') as z:\n    z.write('report.txt', compress_type=zipfile.ZIP_DEFLATED)"
      }
    ],
    traps: [
      "Trap 1 (`shutil.rmtree()` without dry-run): Ye Recycle Bin bypass karke turant sab mita deta hai! Pehle `print('Deleting:', path)` se list verify karo.",
      "Trap 2 (`shutil.move(file, 'C:\\NonExistentFolder')`): Agar destination folder exist nahi karta aur extension nahi hai, toh Python us file ko us naam ki **extensionless file** bana deta hai!",
      "Trap 3 (`ZipFile(..., 'w')` overwrite): Purane ZIP me file add karni ho toh `'a'` (append) use karo; `'w'` purana ZIP mita deta hai."
    ],
    practiceQA: [
      { q: "shutil.copy() aur shutil.copytree() me kya antar hai?", a: "`copy()` single file copy karta hai; `copytree()` poora folder aur uske saare subfolders copy karta hai." },
      { q: "Files rename karne ke liye kaunsa shutil function use hota hai?", a: "`shutil.move()` (move aur rename dono ke liye)." },
      { q: "send2trash aur shutil delete me kya farq hai?", a: "`send2trash` Recycle Bin me bhejta hai; `shutil.rmtree`/`os.unlink` permanent delete karte hain." },
      { q: "zipfile.ZipFile() ke 2 main arguments kya hain?", a: "Filename aur mode (`'r'`, `'w'`, ya `'a'`)." }
    ],
    codeLab: {
      hasMissionTest: true,
      title: "Mission 11: In-Memory ZIP Backup & File Filter",
      desc: "`create_and_list_zip(files_dict)` likho:\n- `io.BytesIO()` buffer me `zipfile.ZipFile(buf, 'w')` kholo\n- `files_dict` ke har `name: content` ko `z.writestr(name, content)` se add karo\n- `z.namelist()` return karo (sorted!).",
      starterCode: "import io, zipfile\n\ndef create_and_list_zip(files_dict):\n    buf = io.BytesIO()\n    # ZipFile me writestr karke sorted namelist() return karo\n    pass\n\nprint(create_and_list_zip({'b.txt': 'hi', 'a.txt': 'hello'}))",
      hint: "`with zipfile.ZipFile(buf, 'w') as z:` me `for k, v in files_dict.items(): z.writestr(k, v)`, phir `return sorted(z.namelist())`.",
      solution: "import io, zipfile\n\ndef create_and_list_zip(files_dict):\n    buf = io.BytesIO()\n    with zipfile.ZipFile(buf, 'w', zipfile.ZIP_DEFLATED) as z:\n        for name, content in files_dict.items():\n            z.writestr(name, content)\n        return sorted(z.namelist())\n\nprint(create_and_list_zip({'b.txt': 'hi', 'a.txt': 'hello'}))"
    },
    games: [
      {
        type: "bug",
        prompt: "Is cleanup script me kya sabse bada khatra hai?",
        code: "import shutil\nshutil.rmtree('C:/Work/Temp')",
        options: ["Permanent delete! Recycle Bin me nahi jayega — galti hui toh data gaya", "Sirf empty folder delete karega", "SyntaxError", "ZIP bana dega"],
        answer: 0,
        explain: "Safe deletion ke liye `send2trash.send2trash()` use karo, aur permanent delete se pehle hamesha `print()` dry-run chalao!"
      },
      {
        type: "predict",
        prompt: "`os.walk()` har step par kya 3 cheezein deta hai?",
        code: "for a, b, c in os.walk('.'):\n    pass",
        options: ["(current_folder, subfolders_list, filenames_list)", "(filenames, sizes, dates)", "(root, extension, zip)", "(drive, parent, stem)"],
        answer: 0,
        explain: "`os.walk()` har directory ke liye 3 values yield karta hai: folder path string, subfolders ki list, aur filenames ki list."
      },
      {
        type: "fill",
        prompt: "Existing ZIP file me purani files delete kiye bina nayi file add karne ke liye mode?",
        code: "z = zipfile.ZipFile('backup.zip', '____')",
        options: ["a", "w", "r", "x"],
        answer: 0,
        explain: "`'a'` (append) purane ZIP ke andar nayi file jodta hai; `'w'` purana ZIP overwrite kar deta hai."
      },
      {
        type: "blocks",
        prompt: "Code Blocks Puzzle: Safe dry-run file deleter pattern banao (sirf `.tmp` files ke liye):",
        blocks: [
          "import os, send2trash",
          "for folder, subs, files in os.walk('.'):",
          "    for f in files:",
          "        if f.endswith('.tmp'): send2trash.send2trash(os.path.join(folder, f))"
        ],
        explain: "Walk -> loop files -> extension check -> `send2trash` safe deletion!"
      }
    ],
    flashcards: [
      { front: "File rename aur folder copy ke 2 shutil functions?", back: "`shutil.move()` (rename/move) aur `shutil.copytree()` (poora folder copy)." },
      { front: "`os.unlink()` vs `send2trash()`?", back: "`os.unlink()` permanent delete karta hai; `send2trash()` Recycle Bin me bhejta hai." },
      { front: "`os.walk()` kya return karta hai?", back: "Har step par `(folder_name, subfolders_list, filenames_list)`." }
    ]
  }
);
