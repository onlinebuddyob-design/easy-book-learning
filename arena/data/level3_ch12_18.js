window.ATBS_DATA.chapters.push(
  {
    id: 12,
    title: "Ch 12: Designing & Deploying Command Line Programs",
    badge: "CLI Crafter",
    estTime: "24 min",
    xpReward: 260,
    analogy: {
      title: "60-Second Desi Analogy: Chhota Tool vs Factory Machine",
      text: "Abhi tak aapke scripts editor se chalte the. Is 3rd Edition ke naye chapter me aap seekhte ho ki apna Python script ek **asli CLI command** kaise banayein — jo terminal me kahin se bhi 1 shabd type karne par chale (`PATH` & `.bat` file), apna alag safe `venv` rakhe, `sys.argv` se inputs le, aur `PyInstaller` se `.exe` ban jaye!"
    },
    concepts: [
      {
        heading: "Terminal, PATH, Virtual Environments (venv) & __file__",
        points: [
          "Commands: `dir` (Windows) / `ls` (Mac/Linux) files dikhata hai; `cls` / `clear` screen saaf karta hai; `where` / `which` batata hai program kis folder me hai.",
          "`PATH` environment variable folders ki list hai jahan OS commands dhoondhta hai.",
          "`__file__` variable currently run ho rahe script ka filename/path batata hai (Interactive Shell me nahi hota!).",
          "**Virtual Environments**: `python -m venv .venv` alag isolated Python folder banata hai taaki ek project ke packages dusre project ko na todein."
        ],
        code: "import sys\nprint('Script:', __file__)\nprint('Args:', sys.argv)  # Command line arguments list"
      },
      {
        heading: "UX Tools (Bext, PyMsgBox, Pyperclip) & Deploying (.bat / PyInstaller)",
        points: [
          "`sys.argv` se command line arguments aate hain (`sys.argv[0]` script name hota hai, `sys.argv[1:]` user arguments).",
          "`pyperclip` clipboard I/O ke liye; `bext` terminal me colorful text aur screen clear karne ke liye; `pymsgbox` pop-up alerts ke liye.",
          "Windows Deployment: `.bat` wrapper banao (`@py.exe C:\\path\\script.py %*`) aur `PATH` folder me rakho.",
          "Standalone App: `python -m PyInstaller --onefile yourScript.py` se single `.exe` banti hai (bina Python install wale PC par bhi chalti hai!)."
        ],
        code: "@echo off\n@py.exe C:\\Tools\\myclip.py %*\n@pause"
      }
    ],
    traps: [
      "Trap 1 (`__file__` in Interactive Shell): `>>> __file__` chalane par `NameError` aata hai kyunki shell kisi `.py` file se nahi chal raha.",
      "Trap 2 (Missing `%*` in `.bat`): Windows `.bat` file me `%*` na lagao toh user ke diye arguments Python script tak pahunchte hi nahi!",
      "Trap 3 (`pip` global clutter): Bina `venv` ke har project ke packages global Python me dalne par version conflicts hote hain."
    ],
    practiceQA: [
      { q: "Windows aur Mac/Linux par folder listing aur screen clear commands?", a: "`dir` / `ls` (listing) aur `cls` / `clear` (clear screen)." },
      { q: "`PATH` environment variable kya hota hai?", a: "Folders ki list jahan terminal command enter karne par OS executable dhoondhta hai." },
      { q: "Virtual env aur PyInstaller one-file executable commands (Windows)?", a: "`python -m venv .venv` aur `python -m PyInstaller --onefile yourScript.py`." }
    ],
    codeLab: {
      hasMissionTest: true,
      title: "Mission 12: CLI Argument Parser Logic",
      desc: "`parse_cli_args(argv)` likho jo `sys.argv` jaisi list le:\n- `argv[0]` script name hai (ignore karo)\n- Agar `'--upper'` ya `'-u'` flag mile toh bache hue words ko UPPERCASE me join karo space se; warna normal join karo.\n- Agar koi word na ho toh `'NO_INPUT'` return karo.",
      starterCode: "def parse_cli_args(argv):\n    # argv[1:] check karo for '--upper' or '-u'\n    pass\n\nprint(parse_cli_args(['tool.py', '--upper', 'hello', 'boss']))\nprint(parse_cli_args(['tool.py']))",
      hint: "Flags aur words ko alag karo: `upper_mode = ('--upper' in argv[1:] or '-u' in argv[1:])`, words filter karke `' '.join(words)`.",
      solution: "def parse_cli_args(argv):\n    args = argv[1:]\n    upper_mode = ('--upper' in args) or ('-u' in args)\n    words = [a for a in args if a not in ('--upper', '-u')]\n    if not words:\n        return 'NO_INPUT'\n    text = ' '.join(words)\n    return text.upper() if upper_mode else text\n\nprint(parse_cli_args(['tool.py', '--upper', 'hello', 'boss']))"
    },
    games: [
      {
        type: "predict",
        prompt: "Command: `python greet.py Alice Bob` — `sys.argv` me kya hoga?",
        code: "import sys\nprint(len(sys.argv), sys.argv[0])",
        options: ["3 greet.py", "2 Alice", "2 greet.py", "3 Alice"],
        answer: 0,
        explain: "`sys.argv[0]` hamesha script ka naam (`'greet.py'`) hota hai, uske baad arguments (`'Alice'`, `'Bob'`) -> total 3 items!"
      },
      {
        type: "fill",
        prompt: "Windows par `.venv` virtual environment banane ka exact command?",
        code: "python -m ____ .venv",
        options: ["venv", "pip", "env", "virtualenv"],
        answer: 0,
        explain: "Python ke built-in `venv` module se `python -m venv .venv` virtual environment banata hai."
      },
      {
        type: "bug",
        prompt: "Is `.bat` launcher se arguments Python script tak kyu nahi pahunch rahe?",
        code: "@echo off\npython C:\\Scripts\\hello.py",
        options: ["%* missing hai — arguments pass karne ke liye %* lagana padta hai", "@echo off hatana hoga", "python3 likhna padta hai", "Extension .cmd hona chahiye"],
        answer: 0,
        explain: "Windows batch files me `%*` saare command line arguments aage forward karta hai."
      },
      {
        type: "blocks",
        prompt: "Code Blocks Puzzle: PyInstaller se single-file `.exe` build karne se pehle `venv` setup order lagao:",
        blocks: [
          "python -m venv .venv",
          ".venv\\Scripts\\activate",
          "pip install pyinstaller",
          "python -m PyInstaller --onefile app.py"
        ],
        explain: "Create venv -> activate -> install PyInstaller -> build `--onefile` executable!"
      }
    ],
    flashcards: [
      { front: "`__file__` variable kya batata hai?", back: "Currently run ho rahi `.py` file ka path/naam (Interactive shell me exist nahi karta)." },
      { front: "`PyInstaller --onefile` kya karta hai?", back: "Python script aur dependencies ko ek single standalone executable (`.exe`) me bundle karta hai." },
      { front: "`bext` aur `pymsgbox` kis kaam aate hain?", back: "`bext` colorful terminal output ke liye; `pymsgbox` GUI pop-up alerts ke liye." }
    ]
  },
  {
    id: 13,
    title: "Ch 13: Web Scraping (Requests, BS4, Selenium & Playwright)",
    badge: "Web Scraper",
    estTime: "30 min",
    xpReward: 300,
    analogy: {
      title: "60-Second Desi Analogy: Postman vs Browser Robot",
      text: "Website se data nikalne ke 3 tools hain: `requests` ek fast postman hai jo seedha HTML/API data le aata hai (`bs4` BeautifulSoup us HTML ko read karke tags nikalta hai). Par agar website JavaScript-heavy hai ya button click/login chahiye, toh **Selenium** ya **Playwright** asli browser robot ban kar click aur type karte hain!"
    },
    concepts: [
      {
        heading: "webbrowser, requests & Saving Binary Files",
        points: [
          "`webbrowser.open('https://...')` sirf browser tab kholta hai.",
          "`res = requests.get(url)` -> `res.status_code` (`200` = OK, `404` = Not Found), `res.text` HTML/text deta hai.",
          "`res.raise_for_status()` download fail hone par turant exception raise karta hai (OK par kuch nahi karta).",
          "File save karne ke liye `'wb'` (write-binary) mode + `for chunk in res.iter_content(100000): f.write(chunk)` use karo."
        ],
        code: "import requests\nres = requests.get('https://automatetheboringstuff.com')\nres.raise_for_status()\nprint(len(res.text))"
      },
      {
        heading: "APIs (JSON) & HTML Parsing with BeautifulSoup (bs4)",
        points: [
          "APIs (jaise Weather API) clean JSON/XML dete hain — HTML scraping se 10x reliable!",
          "`F12` se Browser DevTools khol ke CSS selector (`#id`, `.class`) dekho.",
          "`soup = bs4.BeautifulSoup(res.text, 'html.parser')` -> `elems = soup.select('#main')` -> `elems[0].getText()` aur `elems[0].attrs`."
        ],
        code: "import bs4\nsoup = bs4.BeautifulSoup('<p id=\"msg\" class=\"hi\">Hello!</p>', 'html.parser')\nel = soup.select('#msg')[0]\nprint(el.getText(), el.attrs['class'])"
      },
      {
        heading: "Browser Automation: Selenium & Playwright (New in 3e!)",
        points: [
          "**Selenium**: `from selenium import webdriver` -> `find_element` / `find_elements`, `.click()`, `.send_keys()`, `forward()`, `back()`, `refresh()`.",
          "**Playwright (Brand New in 3e!)**: `from playwright.sync_api import sync_playwright` -> modern, ultra-fast! `page.press('Control+A')`, `go_forward()`, `go_back()`, `reload()`."
        ],
        code: "from playwright.sync_api import sync_playwright\nwith sync_playwright() as p:\n    browser = p.chromium.launch()\n    page = browser.new_page()\n    page.goto('https://example.com')"
      }
    ],
    traps: [
      "Trap 1 (`open('file', 'w')` with `iter_content`): `iter_content()` bytes deta hai! Binary write `'wb'` use na karo toh crash hoga.",
      "Trap 2 (`#main` vs `.highlight`): CSS me `#` ID selector hai aur `.` Class selector hai — ulta mat lagana!",
      "Trap 3 (Skipping `raise_for_status()`): 404 error page ka HTML bhi `res.text` me aa jata hai; bina `raise_for_status()` ke script galat page parse karegi."
    ],
    practiceQA: [
      { q: "webbrowser, requests aur bs4 me kya farq hai?", a: "`webbrowser` URL kholta hai; `requests` web pages/files download karta hai; `bs4` HTML parse karta hai." },
      { q: "CSS selector `#main` aur `.highlight` kya select karte hain?", a: "`#main` id='main' wala element; `.highlight` class='highlight' wale elements." },
      { q: "Selenium aur Playwright ke forward/back/reload methods?", a: "Selenium: `forward()`, `back()`, `refresh()`. Playwright: `go_forward()`, `go_back()`, `reload()`." }
    ],
    codeLab: {
      hasMissionTest: true,
      title: "Mission 13: HTML & API Data Extractor (Offline Safe)",
      desc: "1) `extract_links(html)`: Python stdlib `html.parser` ya `re` se saare `<a href=\"...\">` URLs ki list return karo.\n2) `weather_summary(api_json_str)`: `json.loads()` se `{'city': ..., 'temp_c': ...}` padh ke `'City: <temp_c>C'` return karo.",
      starterCode: "import json, re\n\ndef extract_links(html):\n    # href=\"...\" ke andar ke URLs nikalo\n    pass\n\ndef weather_summary(api_json_str):\n    # json.loads() use karo\n    pass\n\nprint(extract_links('<a href=\"https://a.com\">A</a> <a href=\"https://b.com\">B</a>'))\nprint(weather_summary('{\"city\": \"Gurugram\", \"temp_c\": 24}'))",
      hint: "`re.findall(r'href=[\"\\']([^\"\\']+)[\"\\']', html)` aur `d = json.loads(api_json_str); return f\"{d['city']}: {d['temp_c']}C\"`.",
      solution: "import json, re\n\ndef extract_links(html):\n    return re.findall(r'href=[\"\\']([^\"\\']+)[\"\\']', html)\n\ndef weather_summary(api_json_str):\n    d = json.loads(api_json_str)\n    return f\"{d['city']}: {d['temp_c']}C\"\n\nprint(extract_links('<a href=\"https://a.com\">A</a>'))\nprint(weather_summary('{\"city\": \"Gurugram\", \"temp_c\": 24}'))"
    },
    games: [
      {
        type: "fill",
        prompt: "Download fail hone par exception raise karne wala Response method?",
        code: "res = requests.get(url)\nres.____()",
        options: ["raise_for_status", "status_code", "iter_content", "throw_error"],
        answer: 0,
        explain: "`res.raise_for_status()` 4xx/5xx errors par exception raise karta hai aur 200 OK par chup rehta hai."
      },
      {
        type: "predict",
        prompt: "BeautifulSoup me `soup.select('.price')` kya dhoondhega?",
        code: "<span id='price'>99</span> <span class='price'>150</span>",
        options: ["Sirf class='price' wala element (150)", "Sirf id='price' (99)", "Dono", "Kuch nahi"],
        answer: 0,
        explain: "Dot `.price` CSS class selector hai; `#price` ID selector hota."
      },
      {
        type: "bug",
        prompt: "Is file download me kya bug hai?",
        code: "with open('photo.jpg', 'w') as f:\n    for chunk in res.iter_content(100000):\n        f.write(chunk)",
        options: ["'w' ki jagah 'wb' (write binary) mode hona chahiye", "chunk size 100 hona chahiye", "iter_content string deta hai", "Koi bug nahi"],
        answer: 0,
        explain: "`iter_content()` bytes return karta hai, isliye file `'wb'` mode me kholni zaroori hai."
      },
      {
        type: "blocks",
        prompt: "Code Blocks Puzzle: Requests + BeautifulSoup se title text nikalne ka order:",
        blocks: [
          "import requests, bs4",
          "res = requests.get('https://example.com')",
          "res.raise_for_status()",
          "soup = bs4.BeautifulSoup(res.text, 'html.parser')"
        ],
        explain: "Import -> GET -> raise_for_status -> BeautifulSoup parse!"
      }
    ],
    flashcards: [
      { front: "Playwright me Ctrl+A press karne ka method?", back: "`page.press('Control+A')`." },
      { front: "API responses zyada tar kis format me aate hain?", back: "JSON ya XML." },
      { front: "DevTools kholne ki shortcut key?", back: "`F12` (Chrome/Brave/Edge)." }
    ]
  },
  {
    id: 14,
    title: "Ch 14: Excel Spreadsheets (OpenPyXL)",
    badge: "Excel Wizard",
    estTime: "28 min",
    xpReward: 320,
    analogy: {
      title: "60-Second Desi Analogy: Office Accountant on Steroids",
      text: "Export, merchandising aur accounts me Excel hi zindagi hai! `openpyxl` Python se seedha `.xlsx` files padhta, update karta, formulas (`=SUM(...)`) dalta, cells merge/freeze karta, aur bar charts bana deta hai — bina Excel app khole!"
    },
    concepts: [
      {
        heading: "Reading Workbooks, Sheets, Cells & Column Conversion",
        points: [
          "`import openpyxl` -> `wb = openpyxl.load_workbook('sales.xlsx')`.",
          "`wb.sheetnames` saari sheets ke naam deta hai; `sheet = wb['Sheet1']` ya `wb.active`.",
          "Cell value: `sheet['C5'].value` ya `sheet.cell(row=5, column=3).value` (**row/column 1 se start hote hain, 0 se nahi!**).",
          "`sheet.max_row` & `sheet.max_column` table size batate hain.",
          "`openpyxl.utils.get_column_letter(14)` -> `'N'`; `column_index_from_string('M')` -> `13`. Slice: `sheet['A1':'F1']`."
        ],
        code: "import openpyxl\nwb = openpyxl.load_workbook('example.xlsx')\nsheet = wb.active\nfor row in range(1, sheet.max_row + 1):\n    print(sheet.cell(row=row, column=1).value)"
      },
      {
        heading: "Writing, Fonts, Formulas (`data_only=True`), Freeze & Charts",
        points: [
          "Write: `sheet['C5'] = 'Hello'` phir `wb.save('updated.xlsx')` (hamesha naye naam par save karo taaki original safe rahe!).",
          "Styling: `from openpyxl.styles import Font` -> `sheet['A1'].font = Font(size=16, bold=True)`.",
          "Formulas: `sheet['B9'] = '=SUM(B1:B8)'`. **Super Important**: Jab formula wali sheet read karte waqt calculated value chahiye (formula string nahi), toh `load_workbook('f.xlsx', data_only=True)` pass karo!",
          "Layout: `row_dimensions[5].height = 100`, `column_dimensions['C'].hidden = True`, `sheet.freeze_panes = 'A2'` (header row freeze!).",
          "Charts: `Reference()`, `Series()`, `BarChart()`, `chartObj.append(seriesObj)`, `sheet.add_chart()`."
        ],
        code: "sheet['B9'] = '=SUM(B2:B8)'\nsheet.freeze_panes = 'A2'\nwb.save('report_final.xlsx')"
      }
    ],
    traps: [
      "Trap 1 (1-based indexing!): Python lists 0-indexed hain, par `openpyxl` ke `row=1, column=1` **1 se start** hote hain (`row=0` par error!).",
      "Trap 2 (Overwriting same `.xlsx` while learning): Buggy script original file par `wb.save()` karegi toh data kharab ho jayega — hamesha `'output_...'` naam se save karo.",
      "Trap 3 (Reading formula vs value): Default `load_workbook()` formula text (`'=SUM(A1:A5)'`) deta hai; calculated number padhne ke liye `data_only=True` lagao."
    ],
    practiceQA: [
      { q: "Workbook load karne, sheets list karne, aur active sheet lene ke commands?", a: "`openpyxl.load_workbook()`, `wb.sheetnames`, `wb.active`." },
      { q: "Row 5 Col 3 cell ki value padhne ke 2 tarike?", a: "`sheet['C5'].value` ya `sheet.cell(row=5, column=3).value`." },
      { q: "`data_only=True` kab pass karte hain?", a: "Jab Excel formulas ki jagah unka calculated result read karna ho." },
      { q: "Freeze panes kis kaam aate hain?", a: "Scroll karte waqt header rows/columns ko screen par fix rakhne ke liye." }
    ],
    codeLab: {
      hasMissionTest: true,
      title: "Mission 14: Excel Column Converter & Row Calculator",
      desc: "Bina openpyxl dependency ke Excel core logic master karo:\n1) `col_to_num(letter)`: Excel column letter (`'A'`->`1`, `'M'`->`13`, `'AA'`->`27`) ko integer number me badlo.\n2) `build_price_update(rows, updates)`: `rows` list of `[item, price]` hai aur `updates` dict `{'Celery': 1.19}` hai — updated rows list return karo!",
      starterCode: "def col_to_num(letter):\n    # Hint: base-26 math with ord(ch) - ord('A') + 1\n    pass\n\ndef build_price_update(rows, updates):\n    # Agar item updates me ho toh price update karo\n    pass\n\nprint(col_to_num('AA'))\nprint(build_price_update([['Celery', 1.10], ['Apple', 2.0]], {'Celery': 1.19}))",
      hint: "`num = 0; for ch in letter.upper(): num = num * 26 + (ord(ch) - 64); return num`.",
      solution: "def col_to_num(letter):\n    num = 0\n    for ch in letter.upper():\n        num = num * 26 + (ord(ch) - ord('A') + 1)\n    return num\n\ndef build_price_update(rows, updates):\n    return [[item, updates.get(item, price)] for item, price in rows]\n\nprint(col_to_num('AA'))\nprint(build_price_update([['Celery', 1.10], ['Apple', 2.0]], {'Celery': 1.19}))"
    },
    games: [
      {
        type: "bug",
        prompt: "Is openpyxl loop me kya error aayega?",
        code: "for r in range(sheet.max_row):\n    print(sheet.cell(row=r, column=1).value)",
        options: ["ValueError: row=0 invalid hai! openpyxl 1-based hai: range(1, sheet.max_row + 1)", "SyntaxError", "column=1 invalid hai", "Koi error nahi"],
        answer: 0,
        explain: "Excel rows aur columns `1` se shuru hote hain, `0` se nahi!"
      },
      {
        type: "fill",
        prompt: "Excel file kholte waqt formulas ki jagah calculated value chahiye toh kya parameter dein?",
        code: "wb = openpyxl.load_workbook('bill.xlsx', ____=True)",
        options: ["data_only", "values_only", "calc", "formulas"],
        answer: 0,
        explain: "`data_only=True` formulas ke cached calculated numbers return karta hai."
      },
      {
        type: "predict",
        prompt: "`sheet.freeze_panes = 'A2'` kya karega?",
        code: "sheet.freeze_panes = 'A2'",
        options: ["Row 1 (Header) ko freeze kar dega taaki scroll par bhi dikhe", "Sirf cell A2 lock karega", "Column A aur B delete karega", "Row 2 hide karega"],
        answer: 0,
        explain: "Freeze panes `A2` ke upar ki saari rows (Row 1) ko scroll me fix rakhta hai."
      },
      {
        type: "blocks",
        prompt: "Code Blocks Puzzle: Excel file me formula likh ke safe save karne ka order:",
        blocks: [
          "import openpyxl",
          "wb = openpyxl.load_workbook('input.xlsx')",
          "sheet = wb.active",
          "sheet['B9'] = '=SUM(B1:B8)'",
          "wb.save('output.xlsx')"
        ],
        explain: "Load -> select sheet -> write formula -> save to new file!"
      }
    ],
    flashcards: [
      { front: "Column 14 ko letter aur 'M' ko number me badalne ke functions?", back: "`get_column_letter(14)` -> `'N'`; `column_index_from_string('M')` -> `13`." },
      { front: "Cell C5 ki value read aur write karne ke syntax?", back: "Read: `sheet['C5'].value`; Write: `sheet['C5'] = 'Hello'`." },
      { front: "Column C hide karne ka command?", back: "`sheet.column_dimensions['C'].hidden = True`." }
    ]
  },
  {
    id: 15,
    title: "Ch 15: Google Sheets (EZSheets)",
    badge: "Cloud Sheet Pro",
    estTime: "20 min",
    xpReward: 280,
    analogy: {
      title: "60-Second Desi Analogy: Cloud Register with Live Link",
      text: "Local Excel aapke PC par rehta hai; **Google Sheets** cloud par rehta hai jise phone, office, aur bots sab live update kar sakte hain! Al Sweigart ka **`ezsheets`** module Google Sheets API aur Google Drive API ko simple Python objects (`Spreadsheet` & `Sheet`) me badal deta hai."
    },
    concepts: [
      {
        heading: "Google Cloud Setup, Credentials & Tokens",
        points: [
          "Google Cloud Console me project bana kar **Google Sheets API** aur **Google Drive API** enable karo.",
          "3 files chahiye hoti hain: `credentials-sheets.json` (OAuth client), plus auto-generated `token-sheets.pickle` aur `token-drive.pickle`.",
          "Security Rule: Credentials/Token files kabhi public GitHub par upload mat karo!"
        ],
        code: "import ezsheets\nss = ezsheets.Spreadsheet('SPREADSHEET_ID_OR_URL')\nprint(ss.title, ss.sheetTitles)"
      },
      {
        heading: "Spreadsheet & Sheet Operations, Upload/Download & Quotas",
        points: [
          "`ezsheets.upload('my.xlsx')` local Excel ko Google Sheet bana kar upload karta hai; `ss.downloadAsExcel()` wapas `.xlsx` download karta hai.",
          "Data read/write: `ss['Students']['B2']` ya `sheet.getRow(1)` / `sheet.updateRow(1, [...])`.",
          "Size properties: `sheet.rowCount` & `sheet.columnCount`. `ezsheets.getColumnLetterOf(999)` -> `'ALK'`.",
          "`sheet.delete()` Trash me bhejta hai; permanent delete ke liye `sheet.delete(permanent=True)`.",
          "**API Quota Limit**: Bahut fast calls karne par `ezsheets` throttle (slow down) karta hai taaki Google rate limit na toote!"
        ],
        code: "sheet = ss[0]\nsheet['A1'] = 'Product'\nsheet['B1'] = 'Price'\nss.downloadAsExcel('backup.xlsx')"
      }
    ],
    traps: [
      "Trap 1 (`sheet.delete()` vs `permanent=True`): Normal `delete()` Trash me bhejta hai; `permanent=True` undo nahi ho sakta.",
      "Trap 2 (Google Quota Exceeded): Loop me 1,000 baar ek-ek cell `sheet['A1'] = x` update karoge toh bahut slow hoga — `updateRow()` / `updateRows()` batch use karo!",
      "Trap 3 (Missing Drive API): Sirf Sheets API enable karne se upload/list fail hota hai — Drive API bhi enable honi chahiye."
    ],
    practiceQA: [
      { q: "Google Sheets access karne ke liye kaunsi 3 auth files chahiye?", a: "Credentials file aur 2 token files (Google Sheets token + Google Drive token)." },
      { q: "Excel upload aur download karne ke EZSheets methods?", a: "`ezsheets.upload('file.xlsx')` aur `ss.downloadAsExcel()`." },
      { q: "Agar bahut tezi se calls karein toh EZSheets kya karta hai?", a: "Wo aapke method calls ko throttle (slow) kar deta hai taaki Google quota na tute." }
    ],
    codeLab: {
      hasMissionTest: true,
      title: "Mission 15: Sheet Row Audit & Batch Validator",
      desc: "`find_total_mismatch(rows)` likho (Book's 'Finding Mistakes in a Spreadsheet' concept!):\n- `rows` list of `[qty, price, recorded_total]` rows hai (e.g. `[[2, 50, 100], [3, 40, 110]]`)\n- Jis row index (0-based) par `qty * price != recorded_total` ho, un indexes ki list return karo (e.g. `[1]`).",
      starterCode: "def find_total_mismatch(rows):\n    # Har row check karo: qty * price != recorded_total\n    pass\n\nprint(find_total_mismatch([[2, 50, 100], [3, 40, 110], [5, 10, 50]]))",
      hint: "`[i for i, (q, p, tot) in enumerate(rows) if q * p != tot]`.",
      solution: "def find_total_mismatch(rows):\n    return [i for i, (q, p, tot) in enumerate(rows) if q * p != tot]\n\nprint(find_total_mismatch([[2, 50, 100], [3, 40, 110], [5, 10, 50]]))"
    },
    games: [
      {
        type: "fill",
        prompt: "Google Sheet ko local `.xlsx` file ke roop me download karne ka method?",
        code: "ss.____()",
        options: ["downloadAsExcel", "exportExcel", "saveAsXlsx", "to_excel"],
        answer: 0,
        explain: "`ss.downloadAsExcel()` Spreadsheet ko Excel file me download karta hai."
      },
      {
        type: "predict",
        prompt: "Cell B2 ko 'Students' sheet se padhne ka EZSheets syntax?",
        code: "# Spreadsheet ss, sheet 'Students', cell 'B2'",
        options: ["ss['Students']['B2']", "ss.cell('Students', 'B2')", "ss.get('B2')", "ss['B2']['Students']"],
        answer: 0,
        explain: "`ss['Students']['B2']` seedha cell ki value return karta hai."
      },
      {
        type: "bug",
        prompt: "Ek sheet ke 5000 cells update karne me 10 minute kyu lag rahe hain?",
        code: "for r in range(1, 5001):\n    sheet[f'A{r}'] = r",
        options: ["Har cell update alag API call hai aur EZSheets quota bachane ke liye throttle karta hai; updateRows() batch use karo!", "Python slow hai", "for loop broken hai", "Google Sheets max 100 rows leta hai"],
        answer: 0,
        explain: "Batch update (`updateRow` / `updateRows`) ek API call me hazaaron cells update kar deta hai!"
      },
      {
        type: "blocks",
        prompt: "Code Blocks Puzzle: Local Excel ko Google Sheets par upload karke read karne ka order:",
        blocks: [
          "import ezsheets",
          "ss = ezsheets.upload('inventory.xlsx')",
          "sheet = ss[0]",
          "print(sheet.rowCount, sheet['A1'])"
        ],
        explain: "Import -> upload() -> first sheet -> read rowCount/cells!"
      }
    ],
    flashcards: [
      { front: "EZSheets ke 2 main object types?", back: "`ezsheets.Spreadsheet` aur `ezsheets.Sheet`." },
      { front: "Column 999 ka letter nikalne ka EZSheets function?", back: "`ezsheets.getColumnLetterOf(999)`." },
      { front: "`sheet.delete()` permanent kab hota hai?", back: "Sirf jab `permanent=True` pass kiya jaye." }
    ]
  },
  {
    id: 16,
    title: "Ch 16: SQLite Databases (sqlite3 & SQL)",
    badge: "DB Architect",
    estTime: "28 min",
    xpReward: 300,
    analogy: {
      title: "60-Second Desi Analogy: Spreadsheets vs Bank Locker Vault",
      text: "Spreadsheets small data ke liye theek hain, par jab data lakhs rows ka ho, multiple tables judne hon, ya strict data types chahiye hon — **SQLite** (Python me built-in, zero setup, single `.db` file!) ek atomic **ACID bank vault** deta hai!"
    },
    concepts: [
      {
        heading: "Connecting, STRICT Tables & SQLite Data Types",
        points: [
          "`import sqlite3` -> `conn = sqlite3.connect('example.db', isolation_level=None)` (`isolation_level=None` autocommit on karta hai).",
          "`STRICT` keyword (modern SQLite): har column ka exact type enforce karta hai (`TEXT`, `INTEGER`, `REAL`, `BLOB`).",
          "`':memory:'` filename dene par super-fast temporary RAM database banta hai.",
          "Schema inspect: `PRAGMA table_info(table_name)` ya `sqlite_schema`."
        ],
        code: "import sqlite3\nconn = sqlite3.connect(':memory:', isolation_level=None)\nconn.execute('CREATE TABLE cats (id INTEGER PRIMARY KEY, name TEXT, age INTEGER) STRICT')"
      },
      {
        heading: "CRUD, Transactions (ACID), Indexes & Foreign Keys",
        points: [
          "**CRUD**: Create (`INSERT INTO`), Read (`SELECT ... FROM ... WHERE`), Update (`UPDATE ... SET ... WHERE`), Delete (`DELETE FROM ... WHERE`).",
          "**SQL Injection Safety**: Hamesha `?` placeholders use karo (`conn.execute('INSERT INTO cats (name) VALUES (?)', (name,))`), kabhi f-string se user input SQL me mat chipkao!",
          "**ACID**: Atomic, Consistent, Isolated, Durable (`BEGIN` / `COMMIT` / `ROLLBACK`).",
          "`CREATE INDEX idx_name ON cats (name)` queries fast karta hai; **Foreign Keys** ek table ko dusre se jodti hain; `DROP TABLE cats` table delete karta hai; `conn.iterdump()` SQL backup banata hai."
        ],
        code: "conn.execute('INSERT INTO cats (name, age) VALUES (?, ?)', ('Zophie', 8))\nrows = conn.execute('SELECT name, age FROM cats WHERE age > 5').fetchall()\nprint(rows)"
      }
    ],
    traps: [
      "Trap 1 (`UPDATE` ya `DELETE` without `WHERE`!): Agar `WHERE` clause bhool gaye toh poori table ke SAARE records update ya delete ho jayenge!",
      "Trap 2 (f-string SQL Injection): `f\"SELECT * FROM users WHERE name='{u}'\"` dangerous bug hai! Hamesha `(u,)` parameter tuple with `?` use karo.",
      "Trap 3 (Missing `STRICT`): Bina `STRICT` ke SQLite `'abc'` ko INTEGER column me bhi ghusa deta hai!"
    ],
    practiceQA: [
      { q: "CRUD aur ACID ka full form kya hai?", a: "CRUD: Create, Read, Update, Delete. ACID: Atomic, Consistent, Isolated, Durable." },
      { q: "SQLite me INTEGER aur REAL Python ke kin types jaise hain?", a: "INTEGER = `int`, REAL = `float`." },
      { q: "In-memory database aur backup dump ke liye kya use hota hai?", a: "`':memory:'` filename aur `conn.iterdump()`." }
    ],
    codeLab: {
      hasMissionTest: true,
      title: "Mission 16: Real In-Memory SQLite CRUD",
      desc: "Python ke built-in `sqlite3` se `setup_and_query_orders()` likho:\n1) `:memory:` DB banao (`isolation_level=None`)\n2) `orders (id INTEGER PRIMARY KEY, item TEXT, qty INTEGER)` table create karo\n3) Insert karo: `('Shirt', 10)`, `('Cap', 25)`, `('Jeans', 5)`\n4) Return `SELECT item FROM orders WHERE qty >= 10 ORDER BY qty DESC` ke item names ki list (`['Cap', 'Shirt']`).",
      starterCode: "import sqlite3\n\ndef setup_and_query_orders():\n    conn = sqlite3.connect(':memory:', isolation_level=None)\n    # CREATE TABLE, INSERT 3 rows, SELECT with WHERE & ORDER BY\n    pass\n\nprint(setup_and_query_orders())",
      hint: "`rows = conn.execute('SELECT item FROM orders WHERE qty >= 10 ORDER BY qty DESC').fetchall(); return [r[0] for r in rows]`.",
      solution: "import sqlite3\n\ndef setup_and_query_orders():\n    conn = sqlite3.connect(':memory:', isolation_level=None)\n    conn.execute('CREATE TABLE orders (id INTEGER PRIMARY KEY, item TEXT, qty INTEGER) STRICT')\n    conn.executemany('INSERT INTO orders (item, qty) VALUES (?, ?)', [('Shirt', 10), ('Cap', 25), ('Jeans', 5)])\n    rows = conn.execute('SELECT item FROM orders WHERE qty >= 10 ORDER BY qty DESC').fetchall()\n    return [r[0] for r in rows]\n\nprint(setup_and_query_orders())"
    },
    games: [
      {
        type: "bug",
        prompt: "Is SQL command se poora database kyu tabah ho jayega?",
        code: "conn.execute(\"UPDATE employees SET salary = 0\")",
        options: ["WHERE clause missing hai — table ke SAARE employees ki salary 0 ho jayegi!", "SyntaxError", "salary TEXT hona chahiye", "SELECT likhna tha"],
        answer: 0,
        explain: "UPDATE aur DELETE me hamesha `WHERE` condition lagao warna har row badal jayegi!"
      },
      {
        type: "fill",
        prompt: "SQLite ko disk file ke bajaye fast RAM me chalane ke liye filename kya dein?",
        code: "conn = sqlite3.connect('____')",
        options: [":memory:", "ram.db", "temp", ":ram:"],
        answer: 0,
        explain: "`':memory:'` SQLite me pure RAM in-memory database banata hai."
      },
      {
        type: "predict",
        prompt: "`STRICT` mode table me `INTEGER` column me `'hello'` insert karne par kya hoga?",
        code: "CREATE TABLE t (age INTEGER) STRICT;\nINSERT INTO t VALUES ('hello');",
        options: ["Exception raise hoga (type mismatch blocked)", "Silent save ho jayega", "'hello' 0 ban jayega", "Table delete ho jayegi"],
        answer: 0,
        explain: "STRICT mode galat data type insert karne se rokta hai aur error raise karta hai."
      },
      {
        type: "blocks",
        prompt: "Code Blocks Puzzle: Safe parameterized INSERT query order lagao:",
        blocks: [
          "import sqlite3",
          "conn = sqlite3.connect('app.db', isolation_level=None)",
          "conn.execute('INSERT INTO users (name) VALUES (?)', ('Boss',))",
          "print(conn.execute('SELECT * FROM users').fetchall())"
        ],
        explain: "Connect -> safe `?` parameterized INSERT -> SELECT fetchall!"
      }
    ],
    flashcards: [
      { front: "`isolation_level=None` ka matlab?", back: "SQLite me auto-commit mode enable karta hai." },
      { front: "`DROP TABLE cats` kya karta hai?", back: "`cats` table aur uska saara data permanently delete karta hai." },
      { front: "Foreign Key ka kaam?", back: "Ek table ke records ko dusre table ke records se link karna." }
    ]
  },
  {
    id: 17,
    title: "Ch 17: PDF & Word Documents (pypdf, pdfminer, python-docx)",
    badge: "Doc Automator",
    estTime: "24 min",
    xpReward: 280,
    analogy: {
      title: "60-Second Desi Analogy: Digital Printing Press",
      text: "Contracts, invoices, aur certificates PDF ya `.docx` me aate hain. 3rd Edition me **`pypdf`** se aap PDFs merge, rotate, decrypt aur text/images extract kar sakte ho (`pdfminer.six` messy text aur clean nikalta hai), aur **`python-docx`** se Word documents ke Paragraphs aur styled Runs auto-generate kar sakte ho!"
    },
    concepts: [
      {
        heading: "PDF Automation: pypdf & pdfminer.high_level",
        points: [
          "`import pypdf` -> `reader = pypdf.PdfReader('doc.pdf')` -> `len(reader.pages)`, `reader.pages[0].extract_text()` (page 0 pehla page hai!).",
          "Encrypted PDF: `reader.is_encrypted` -> `reader.decrypt('swordfish')`.",
          "`PdfWriter` se pages merge, rotate (`page.rotate(-90)` counterclockwise, `90` clockwise), aur nayi PDF save (`'wb'` mode me `writer.write(f)`).",
          "**3rd Ed Upgrade**: `pdfminer.high_level.extract_text()` complex layouts se behtar text nikalta hai (aur chapter AI/LLM se PDF text clean karna bhi sikhata hai!)."
        ],
        code: "import pypdf\nreader = pypdf.PdfReader('meeting.pdf')\nprint(reader.pages[0].extract_text())"
      },
      {
        heading: "Word Documents (.docx): Document, Paragraph & Run",
        points: [
          "`import docx` -> `doc = docx.Document('demo.docx')` (naya blank doc banane ke liye `docx.Document()`).",
          "`doc.paragraphs` list of `Paragraph` objects deta hai; har Paragraph ke andar **`Run`** objects hote hain (jahan formatting badalti hai — jaise bold/italic).",
          "`run.bold`: `True` (always bold), `False` (never bold), `None` (style ki default setting follow karega).",
          "`doc.add_paragraph('Hello!')`, `doc.add_heading('Title', 0)` (levels 0 se 9 tak), `doc.add_picture('img.png')`."
        ],
        code: "import docx\ndoc = docx.Document()\ndoc.add_heading('Invoice', 0)\np = doc.add_paragraph('Total: ')\nr = p.add_run('Rs 500')\nr.bold = True\ndoc.save('invoice.docx')"
      }
    ],
    traps: [
      "Trap 1 (0-based PDF pages): 5th page chahiye toh index `4` (`pages[4]`) use karo, `5` nahi!",
      "Trap 2 (`Paragraph` vs `Run` styling): Bold/italic/underline attributes `Paragraph` par nahi, **`Run`** object par hote hain!",
      "Trap 3 (`writer.write()` mode): PDF binary format hai — file hamesha `'wb'` mode me open karo."
    ],
    practiceQA: [
      { q: "PDF decrypt aur counterclockwise rotate karne ke commands?", a: "`decrypt('password')` aur `rotate(-90)` / `-180` / `-270`." },
      { q: "Paragraph aur Run object me kya farq hai?", a: "Paragraph ek paragraph darshata hai aur ek ya zyada Run objects (same-style text spans) se mil kar banta hai." },
      { q: "add_heading() me valid heading level numbers?", a: "Integers `0` se `9` tak." }
    ],
    codeLab: {
      hasMissionTest: true,
      title: "Mission 17: Document Text Cleaner & Heading Formatter",
      desc: "PDF/Word text extraction ke baad cleanup zaroori hota hai:\n1) `clean_extracted_text(raw)`: extra blank lines aur trailing spaces saaf karke clean lines `\\n` se join karo.\n2) `make_outline(headings)`: list of `(level, title)` tuples ko Markdown outline string me badlo (e.g. `[(0, 'Main'), (1, 'Sub')]` -> `'# Main\\n## Sub'`).",
      starterCode: "def clean_extracted_text(raw):\n    # Empty/whitespace-only lines hatao, har line strip() karo\n    pass\n\ndef make_outline(headings):\n    # level 0 -> '#', level 1 -> '##' ... ('#' * (level + 1))\n    pass\n\nprint(clean_extracted_text('  Line 1  \\n\\n   \\nLine 2 '))\nprint(make_outline([(0, 'Report'), (1, 'Sales')]))",
      hint: "`[l.strip() for l in raw.splitlines() if l.strip()]` aur `'\\n'.join(f\"{'#' * (lvl + 1)} {title}\" for lvl, title in headings)`.",
      solution: "def clean_extracted_text(raw):\n    return '\\n'.join(line.strip() for line in raw.splitlines() if line.strip())\n\ndef make_outline(headings):\n    return '\\n'.join(f\"{'#' * (lvl + 1)} {title}\" for lvl, title in headings)\n\nprint(clean_extracted_text('  Line 1  \\n\\n   \\nLine 2 '))\nprint(make_outline([(0, 'Report'), (1, 'Sales')]))"
    },
    games: [
      {
        type: "predict",
        prompt: "Word `.docx` me `run.bold = None` set karne se kya hoga?",
        code: "p.runs[0].bold = None",
        options: ["Run us paragraph ke style ki default bold setting use karega", "Hamesha bold ho jayega", "Error aayega", "Text delete ho jayega"],
        answer: 0,
        explain: "`True` = force bold, `False` = force not bold, `None` = style ki default setting follow karo."
      },
      {
        type: "fill",
        prompt: "PDF ke page ko 90 degree counterclockwise (ulti disha) rotate karne ka argument?",
        code: "page.rotate(____)",
        options: ["-90", "90", "180", "0"],
        answer: 0,
        explain: "Negative integers (`-90`, `-180`, `-270`) counterclockwise rotate karte hain."
      },
      {
        type: "bug",
        prompt: "5th page padhne me index off-by-one bug kyu hai?",
        code: "fifth = reader.pages[5]",
        options: ["Pages 0-indexed hain; 5th page index 4 par hota hai!", "pages 1 se start hota hai", "SyntaxError", "extract_text() missing"],
        answer: 0,
        explain: "Index 0 pehla page hai, isliye 5th page `pages[4]` par hoga."
      },
      {
        type: "blocks",
        prompt: "Code Blocks Puzzle: Naya Word document bana kar heading aur paragraph save karo:",
        blocks: [
          "import docx",
          "doc = docx.Document()",
          "doc.add_heading('Summary', 0)",
          "doc.add_paragraph('Done!')",
          "doc.save('out.docx')"
        ],
        explain: "Create Document() -> add_heading -> add_paragraph -> save()!"
      }
    ],
    flashcards: [
      { front: "Naya blank Word document kaise banate hain?", back: "`docx.Document()` (bina filename argument ke)." },
      { front: "PDF extract karne ke 3e ke 2 libraries?", back: "`pypdf` aur `pdfminer.high_level`." },
      { front: "Password-protected PDF unlock karne ka method?", back: "`reader.decrypt('password')`." }
    ]
  },
  {
    id: 18,
    title: "Ch 18: CSV, JSON & XML Files",
    badge: "Data Translator",
    estTime: "24 min",
    xpReward: 280,
    analogy: {
      title: "60-Second Desi Analogy: 3 Universal Data Languages",
      text: "Software duniya me data 3 plain-text formats me ghoomta hai: **CSV** (simple Excel table), **JSON** (Python dict/list jaisa API format), aur **XML** (HTML jaisa tag format — 3rd Edition me `xmltodict` ke saath!). In teeno ko convert karna aana matlab har API aur spreadsheet ko control karna!"
    },
    concepts: [
      {
        heading: "CSV Module (Reader, Writer, Delimiter & newline='')",
        points: [
          "Excel vs CSV: CSV me formulas, fonts, cell widths, charts, ya merged cells NAHI hote — sirf plain text!",
          "`import csv` -> `with open('data.csv', 'r', newline='') as f:` -> `reader = csv.reader(f)` -> `list(reader)` ya `for row in reader:`.",
          "Writing: `with open('out.csv', 'w', newline='') as f:` -> `writer = csv.writer(f)` -> `writer.writerow(['a', 'b'])`.",
          "`delimiter='\\t'` tab-separated (TSV) banata hai; `lineterminator='\\n\\n'` double line spacing deta hai."
        ],
        code: "import csv\nwith open('out.csv', 'w', newline='') as f:\n    w = csv.writer(f)\n    w.writerow(['Name', 'Score'])\n    w.writerow(['Boss', 100])"
      },
      {
        heading: "JSON (`loads` / `dumps`) & XML (`xmltodict` — New 3e!)",
        points: [
          "`json.loads(json_str)`: JSON string ko Python dict/list me badalta hai (`loads` = load string).",
          "`json.dumps(py_obj)`: Python data ko JSON string me badalta hai.",
          "JSON syntax rules: Keys hamesha double quotes `\"...\"` me, Python `None` -> JSON **`null`**, `True`/`False` -> lowercase **`true`/`false`**!",
          "**XML (`xmltodict`)**: `<person><name>Al</name></person>` HTML jaise tags use karta hai; `xmltodict.parse(xml_str)` use sidha Python dictionary bana deta hai!"
        ],
        code: "import json\ndata = {'name': 'Boss', 'active': True, 'notes': None}\ns = json.dumps(data)  # '{\"name\": \"Boss\", \"active\": true, \"notes\": null}'\nprint(json.loads(s)['active'])  # True"
      }
    ],
    traps: [
      "Trap 1 (Windows double blank rows in CSV): `open('out.csv', 'w')` me `newline=''` na lagao toh Windows par har row ke beech ek khali line aa jati hai!",
      "Trap 2 (Single quotes in JSON): `\"{'a': 1}\"` valid JSON NAHI hai! JSON me sirf double quotes `\"` chalte hain.",
      "Trap 3 (`split(',')` on CSV): Kabhi CSV ko `line.split(',')` se parse mat karo — agar cell me `'1,000'` ya `'Delhi, India'` ho toh `split(',')` toot jayega, `csv.reader` safely handle karta hai!"
    ],
    practiceQA: [
      { q: "JSON string ko Python aur Python ko JSON string banane ke functions?", a: "`json.loads()` aur `json.dumps()`." },
      { q: "JSON me `None`, `True`, `False` kaise likhe jaate hain?", a: "`null`, `true`, `false` (lowercase)." },
      { q: "CSV writer me `delimiter` aur `lineterminator` kya badalte hain?", a: "`delimiter` cells ke beech ka separator (e.g. tab); `lineterminator` rows ke beech ki line ending." }
    ],
    codeLab: {
      hasMissionTest: true,
      title: "Mission 18: CSV-to-JSON Converter",
      desc: "`csv_to_json_records(csv_text)` likho:\n- `csv.DictReader(io.StringIO(csv_text))` use karke rows ko list of dicts me badlo\n- `json.dumps(records)` return karo!\nExample: `'name,qty\\nPen,5'` -> `'{\"name\": \"Pen\", \"qty\": \"5\"}' in list`.",
      starterCode: "import csv, io, json\n\ndef csv_to_json_records(csv_text):\n    # DictReader + json.dumps use karo\n    pass\n\nprint(csv_to_json_records('name,qty\\nPen,5\\nBook,2'))",
      hint: "`rows = list(csv.DictReader(io.StringIO(csv_text.strip()))); return json.dumps(rows)`.",
      solution: "import csv, io, json\n\ndef csv_to_json_records(csv_text):\n    rows = list(csv.DictReader(io.StringIO(csv_text.strip())))\n    return json.dumps(rows)\n\nprint(csv_to_json_records('name,qty\\nPen,5\\nBook,2'))"
    },
    games: [
      {
        type: "bug",
        prompt: "`json.loads()` yahan `JSONDecodeError` kyu dega?",
        code: "import json\ndata = json.loads(\"{'active': True}\")",
        options: ["JSON me double quotes \"...\" aur lowercase `true` chahiye!", "json.load() use karna chahiye", "Dict empty hona chahiye", "Koi bug nahi"],
        answer: 0,
        explain: "Valid JSON: `'{\"active\": true}'` — single quotes aur capital `True` JSON me illegal hain."
      },
      {
        type: "predict",
        prompt: "`json.dumps({'ok': False, 'err': None})` kya string banayega?",
        code: "import json\nprint(json.dumps({'ok': False, 'err': None}))",
        options: ["{\"ok\": false, \"err\": null}", "{\"ok\": False, \"err\": None}", "{'ok': false, 'err': null}", "Error"],
        answer: 0,
        explain: "Python `False` -> `false`, `None` -> `null` aur double quotes lag jaate hain."
      },
      {
        type: "fill",
        prompt: "Windows par CSV likhte waqt extra blank rows rokne ke liye `open()` me kya pass karein?",
        code: "open('data.csv', 'w', ____='')",
        options: ["newline", "delimiter", "encoding", "sep"],
        answer: 0,
        explain: "`newline=''` pass karne se CSV writer duplicate blank lines nahi dalta."
      },
      {
        type: "blocks",
        prompt: "Code Blocks Puzzle: Header skip karke CSV rows read karne ka order:",
        blocks: [
          "import csv",
          "with open('sales.csv', 'r', newline='') as f:",
          "    reader = csv.reader(f)",
          "    for row in reader:",
          "        if reader.line_num > 1: print(row)"
        ],
        explain: "`reader.line_num == 1` header row hoti hai, `> 1` se sirf data rows milti hain!"
      }
    ],
    flashcards: [
      { front: "CSV aur Excel `.xlsx` me main fark?", back: "CSV sirf plain text hai (no formulas, fonts, charts, merged cells)." },
      { front: "XML format ko Python dict me kaunsi 3e library badalti hai?", back: "`xmltodict` (`xmltodict.parse()`)." },
      { front: "`csv.reader` use kyu karein `split(',')` ki jagah?", back: "Quoted strings ke andar ke commas (e.g. `\"1,000\"`) ko `csv.reader` sahi handle karta hai." }
    ]
  }
);
