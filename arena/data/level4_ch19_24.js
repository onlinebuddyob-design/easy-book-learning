window.ATBS_DATA.chapters.push(
  {
    id: 19,
    title: "Ch 19: Keeping Time, Scheduling Tasks & Launching Programs",
    badge: "Time Lord",
    estTime: "24 min",
    xpReward: 260,
    analogy: {
      title: "60-Second Desi Analogy: Alarm Clock + Munshi Launcher",
      text: "Automation sirf tab useful hai jab wo **sahi time par apne aap chale** ya doosre apps (`notepad.exe`, `ffmpeg`, scripts) ko start kar sake! `time` stopwatch aur sleep ke liye hai, `datetime` calendar dates & durations (`timedelta`) ke liye, aur `subprocess.Popen()` Python se kisi bhi external program ko launch karne ke liye."
    },
    concepts: [
      {
        heading: "time Module & datetime / timedelta",
        points: [
          "**Unix Epoch**: `January 1, 1970, UTC` — `time.time()` tab se lekar ab tak ke seconds float me deta hai (speed measure karne ke liye best!).",
          "`time.sleep(5)` program ko 5 sec pause karta hai; `time.asctime()` readable time string deta hai.",
          "`datetime.datetime.now()` current date/time deta hai; `dt.weekday()` (`0 = Monday` ... `6 = Sunday`).",
          "`datetime.timedelta(days=7)` duration darshata hai — dates me add/subtract kar sakte ho (`now + timedelta(days=30)`).",
          "`dt.strftime('%Y-%m-%d %H:%M')` datetime -> string; `datetime.strptime('2026-12-11', '%Y-%m-%d')` string -> datetime."
        ],
        code: "import datetime\ndt = datetime.datetime(2019, 1, 7)\nprint(dt.weekday())  # 0 (Monday)\nprint((dt + datetime.timedelta(days=10)).strftime('%d %b %Y'))"
      },
      {
        heading: "subprocess.Popen() & OS Schedulers",
        points: [
          "`subprocess.Popen(['C:\\\\Windows\\\\System32\\\\calc.exe'])` kisi bhi app ko launch karta hai (bina ruke aage badhta hai; wait karne ke liye `.wait()`).",
          "Arguments list me do: `subprocess.Popen(['python', 'script.py', 'arg1'])`; output capture karne ke liye `subprocess.run(..., capture_output=True, text=True)`.",
          "Default app me file kholna (Windows): `subprocess.Popen(['start', 'report.pdf'], shell=True)`.",
          "Scheduling: Windows **Task Scheduler**, macOS **launchd**, Linux **cron** (`* * * * *`). Countdown project me `playsound3` se alarm bajaya jata hai."
        ],
        code: "import subprocess\nproc = subprocess.run(['python', '-c', 'print(42)'], capture_output=True, text=True)\nprint('Output:', proc.stdout.strip())"
      }
    ],
    traps: [
      "Trap 1 (`time.sleep(3600)` Ctrl+C): Ek lamba `time.sleep(3600)` Windows ke purane Python builds me `Ctrl+C` slow catch karta hai — 1-second loop `for i in range(3600): time.sleep(1)` zyada responsive hota hai!",
      "Trap 2 (`weekday()` 0-based): `weekday()` me `0` Monday hai (Sunday nahi!), aur `6` Sunday.",
      "Trap 3 (`strftime` vs `strptime`): `f` = Format (datetime -> string), `p` = Parse (string -> datetime)."
    ],
    practiceQA: [
      { q: "Unix Epoch kya hai aur `time.time()` kya deta hai?", a: "1 Jan 1970 UTC reference moment; `time.time()` tab se ab tak ke seconds deta hai." },
      { q: "`datetime` aur `timedelta` me kya farq hai?", a: "`datetime` ek specific date/time point hai; `timedelta` do dates ke beech ka duration hai." },
      { q: "`datetime.datetime(2019, 1, 7).weekday()` kya return karega?", a: "`0` (Monday)." }
    ],
    codeLab: {
      hasMissionTest: true,
      title: "Mission 19: Friday the 13th Finder (Book Classic!)",
      desc: "Book ka Practice Program logic banao:\n1) `is_friday_13(year, month)`: `datetime.date(year, month, 13).weekday() == 4` check karke `True`/`False` return karo (0=Mon .. 4=Fri!).\n2) `add_days_formatted(date_str, days)`: `'YYYY-MM-DD'` parse karke `days` add karo aur `'YYYY-MM-DD'` format me return karo.",
      starterCode: "import datetime\n\ndef is_friday_13(year, month):\n    # weekday() == 4 -> Friday\n    pass\n\ndef add_days_formatted(date_str, days):\n    # strptime -> + timedelta -> strftime\n    pass\n\nprint(is_friday_13(2026, 11))\nprint(add_days_formatted('2026-12-11', 20))",
      hint: "`datetime.date(year, month, 13).weekday() == 4` aur `datetime.datetime.strptime(date_str, '%Y-%m-%d') + datetime.timedelta(days=days)`.",
      solution: "import datetime\n\ndef is_friday_13(year, month):\n    return datetime.date(year, month, 13).weekday() == 4\n\ndef add_days_formatted(date_str, days):\n    dt = datetime.datetime.strptime(date_str, '%Y-%m-%d') + datetime.timedelta(days=days)\n    return dt.strftime('%Y-%m-%d')\n\nprint(is_friday_13(2026, 11))\nprint(add_days_formatted('2026-12-11', 20))"
    },
    games: [
      {
        type: "predict",
        prompt: "`weekday()` me `0` aur `6` kin dino ko darshate hain?",
        code: "import datetime\nprint(datetime.datetime(2019, 1, 7).weekday())  # Jan 7, 2019 was Monday",
        options: ["0 = Monday, 6 = Sunday", "0 = Sunday, 6 = Saturday", "1 = Monday, 7 = Sunday", "Error"],
        answer: 0,
        explain: "Python `datetime.weekday()` me Monday = 0 se lekar Sunday = 6 tak hota hai."
      },
      {
        type: "fill",
        prompt: "Program ko 5 seconds ke liye pause karne ka command?",
        code: "import time\ntime.____(5)",
        options: ["sleep", "wait", "pause", "delay"],
        answer: 0,
        explain: "`time.sleep(seconds)` execution ko utne seconds ke liye rok deta hai."
      },
      {
        type: "bug",
        prompt: "`timedelta` add karne par `TypeError` kyu aaya?",
        code: "import datetime\nnow = datetime.datetime.now()\nprint(now + 7)",
        options: ["Integer 7 seedha add nahi ho sakta; datetime.timedelta(days=7) add karna hoga", "now() string deta hai", "days=7 allowed nahi", "Koi bug nahi"],
        answer: 0,
        explain: "Date arithmetic ke liye hamesha `datetime.timedelta(...)` object add ya subtract karte hain."
      },
      {
        type: "blocks",
        prompt: "Code Blocks Puzzle: String date ko parse karke 1 week baad ki date format karo:",
        blocks: [
          "import datetime",
          "dt = datetime.datetime.strptime('2026-12-01', '%Y-%m-%d')",
          "later = dt + datetime.timedelta(days=7)",
          "print(later.strftime('%Y-%m-%d'))"
        ],
        explain: "strptime() se parse -> timedelta add -> strftime() se format!"
      }
    ],
    flashcards: [
      { front: "`strftime` vs `strptime` yaad rakhne ki trick?", back: "`f` = Format (datetime to string), `p` = Parse (string to datetime)." },
      { front: "Windows, macOS, Linux ke task schedulers?", back: "Windows: Task Scheduler, macOS: `launchd`, Linux: `cron`." },
      { front: "`time.asctime()` kya return karta hai?", back: "Current time ka human-readable string format." }
    ]
  },
  {
    id: 20,
    title: "Ch 20: Sending Email (EZGmail), SMS & ntfy Push Notifications",
    badge: "Alert Commander",
    estTime: "20 min",
    xpReward: 280,
    analogy: {
      title: "60-Second Desi Analogy: Personal Notification Radar",
      text: "Jab koi lamba script 2 ghante baad finish ho, ya kisi supplier ka urgent email aaye, toh aapko screen par baithe rehne ki zaroorat nahi! 3rd Edition me purane SMTP ki jagah **Official Gmail API (`ezgmail`)** aur free **`ntfy` Push Notifications (`requests`)** se phone par turant alert bhejna sikhaya gaya hai!"
    },
    concepts: [
      {
        heading: "EZGmail (Official Gmail API Wrapper)",
        points: [
          "Gmail ke security rules ki wajah se `smtplib` ki jagah `ezgmail` best hai (`credentials.json` + auto-generated `token.json`).",
          "Send: `ezgmail.send('to@example.com', 'Subject', 'Body', ['file.pdf'], cc='...', bcc='...')`.",
          "Objects: **`GmailThread`** (poora conversation) aur **`GmailMessage`** (single email inside `thread.messages`).",
          "Read/Search: `ezgmail.unread()`, `ezgmail.recent()`, `ezgmail.summary(threads)`, `ezgmail.search('has:attachment')`, `msg.downloadAttachments()`."
        ],
        code: "import ezgmail\nezgmail.init()\nthreads = ezgmail.search('has:attachment')\nezgmail.summary(threads)"
      },
      {
        heading: "SMS Email Gateways & Push Notifications (`ntfy` — New 3e!)",
        points: [
          "**SMS Email Gateways** (jaise `number@txt.att.net`): unreliable hote hain, delivery guarantee ya confirmation nahi milta.",
          "**`ntfy` (3rd Ed Super Tool!)**: Bilkul free, zero-signup push notifications! Bas `requests.post('https://ntfy.sh/my_secret_topic', data='Script Done!')` chalao aur phone ke `ntfy` app par notification aa jayega!",
          "Metadata headers (`Title`, `Priority`, `Tags`) bhej sakte ho aur `requests.get('https://ntfy.sh/topic/json')` se messages receive bhi kar sakte ho!"
        ],
        code: "import requests\nrequests.post('https://ntfy.sh/veda_alerts_demo', data='Backup Complete!', headers={'Title': 'Python Bot', 'Priority': 'high'})"
      }
    ],
    traps: [
      "Trap 1 (`token.json` leak): `token.json` aapke Gmail access ki chabi hai — ise password ki tarah secret rakho, kabhi share/commit mat karo!",
      "Trap 2 (Public `ntfy.sh` topic name): `'test'` ya `'alerts'` jaisa common topic name mat rakho warna koi bhi padh/bhej sakta hai — lamba unique secret topic name use karo.",
      "Trap 3 (SMS Gateway reliance): Business critical alerts ke liye SMS email gateways par bharosa mat karo; `ntfy` ya Telegram/Push API use karo."
    ],
    practiceQA: [
      { q: "EZGmail ko Gmail access karne ke liye kaunsi 2 files chahiye?", a: "`credentials.json` aur `token.json`." },
      { q: "`GmailMessage` aur `GmailThread` me kya farq hai?", a: "`GmailMessage` ek single email hai; `GmailThread` multiple replies ka poora conversation thread hai." },
      { q: "Attachments wale emails dhoondhne ka search string aur ntfy library?", a: "`'has:attachment'` aur `requests` library." }
    ],
    codeLab: {
      hasMissionTest: true,
      title: "Mission 20: ntfy Payload & Email Filter Builder",
      desc: "1) `build_ntfy_request(topic, message, priority='default')`: dict return karo `{'url': f'https://ntfy.sh/{topic}', 'data': message, 'headers': {'Priority': priority}}`.\n2) `find_unsubscribe_senders(emails)`: `emails` list of `{'sender': ..., 'body': ...}` dicts hai — un senders ki list return karo jinke body me `'unsubscribe'` (case-insensitive) ho!",
      starterCode: "def build_ntfy_request(topic, message, priority='default'):\n    pass\n\ndef find_unsubscribe_senders(emails):\n    pass\n\nprint(build_ntfy_request('my_topic', 'Done!', 'high'))",
      hint: "`[e['sender'] for e in emails if 'unsubscribe' in e['body'].lower()]`.",
      solution: "def build_ntfy_request(topic, message, priority='default'):\n    return {\n        'url': f'https://ntfy.sh/{topic}',\n        'data': message,\n        'headers': {'Priority': priority}\n    }\n\ndef find_unsubscribe_senders(emails):\n    return [e['sender'] for e in emails if 'unsubscribe' in e['body'].lower()]\n\nprint(build_ntfy_request('my_topic', 'Done!', 'high'))"
    },
    games: [
      {
        type: "fill",
        prompt: "Sirf attachment wale Gmail threads search karne ke liye kya text pass karein?",
        code: "ezgmail.search('____')",
        options: ["has:attachment", "with:file", "is:attached", "attachment=True"],
        answer: 0,
        explain: "Gmail search operator `'has:attachment'` wahi emails filter karta hai jinme files attached hon."
      },
      {
        type: "predict",
        prompt: "`ntfy` push notifications Python se bhejne ke liye book kaunsi library use karta hai?",
        code: "# Send alert to https://ntfy.sh/topic",
        options: ["requests", "smtplib", "ezgmail", "pymsgbox"],
        answer: 0,
        explain: "`requests.post('https://ntfy.sh/topic', data=...)` se 1 line me push notification jata hai."
      },
      {
        type: "bug",
        prompt: "SMS Email Gateways par critical alerts kyu nahi bhejni chahiye?",
        code: "ezgmail.send('9811000000@txt.att.net', '', 'Server Down!')",
        options: ["Unreliable hain, delivery guarantee ya confirmation nahi dete, aur kabhi bhi band ho sakte hain", "Python string allow nahi karta", "ezgmail sirf PDF bhejta hai", "Subject mandatory hai"],
        answer: 0,
        explain: "Book clearly warn karta hai: SMS email gateways ki koi delivery guarantee nahi hoti — `ntfy` push notifications use karo."
      },
      {
        type: "blocks",
        prompt: "Code Blocks Puzzle: EZGmail se unread summary print karne ka order:",
        blocks: [
          "import ezgmail",
          "ezgmail.init()",
          "unread = ezgmail.unread()",
          "ezgmail.summary(unread)"
        ],
        explain: "Import -> init() -> unread() -> summary()!"
      }
    ],
    flashcards: [
      { front: "Account ka current Gmail address kaise check karein?", back: "`ezgmail.EMAIL_ADDRESS`." },
      { front: "`ezgmail.unread()` default kitne threads deta hai?", back: "25 most recent unread threads (`maxResults` se badha sakte ho)." },
      { front: "`ntfy` notifications receive kaise karte hain?", back: "`requests.get('https://ntfy.sh/topic/json')` se." }
    ]
  },
  {
    id: 21,
    title: "Ch 21: Making Graphs (Matplotlib) & Images (Pillow)",
    badge: "Pixel & Chart Pro",
    estTime: "26 min",
    xpReward: 280,
    analogy: {
      title: "60-Second Desi Analogy: Photo Studio + Chart Designer",
      text: "100 product photos par watermark/logo lagana ho, resize karna ho, ya sales data se **Line/Bar/Pie Charts** banane hon — Python me **Pillow (`PIL`)** images ke pixels control karta hai aur **Matplotlib** (3rd Edition me newly added!) professional graphs PNG me save kar deta hai!"
    },
    concepts: [
      {
        heading: "RGBA Colors, Coordinates & Pillow Image Manipulation",
        points: [
          "RGBA = `(Red, Green, Blue, Alpha)` har value `0..255`. `ImageColor.getcolor('CornflowerBlue', 'RGBA')` -> `(100, 149, 237, 255)`.",
          "Image coordinates top-left `(0, 0)` se start hote hain (`y` niche jaane par badhta hai!).",
          "`from PIL import Image` -> `im = Image.open('zophie.png')` -> `im.size` `(width, height)` tuple deta hai.",
          "Methods (original image ko nahi badalte, naya Image return karte hain): `im.crop((left, top, right, bottom))`, `im.resize((w, h))`, `im.rotate(90, expand=True)`, `im.transpose(...)`, `im.paste(logo, (x, y))`, `im.save('out.png')`.",
          "`ImageDraw.Draw(im)` se `point()`, `line()`, `rectangle()`, `text()` draw hote hain; `pyperclipimg` clipboard me image copy/paste karta hai."
        ],
        code: "from PIL import Image, ImageColor\nprint(ImageColor.getcolor('CornflowerBlue', 'RGBA'))\n# cropped = im.crop((0, 50, 50, 100))"
      },
      {
        heading: "Creating Graphs with Matplotlib (New in 3e!)",
        points: [
          "`import matplotlib.pyplot as plt`.",
          "4 Main Charts: `plt.plot(x, y)` (Line), `plt.scatter(x, y)` (Scatter), `plt.bar(labels, vals)` (Bar), `plt.pie(vals, labels=...)` (Pie).",
          "Save & View: `plt.savefig('chart.png')` image file banata hai; `plt.show()` screen par dikhata hai.",
          "**Important Trap**: `plt.show()` chalane ke baad Matplotlib graph data reset kar deta hai — isliye agar file save aur show dono karne hon, toh **`plt.savefig()` ko `plt.show()` se PEHLE** call karo!"
        ],
        code: "import matplotlib.pyplot as plt\nplt.bar(['Jan', 'Feb', 'Mar'], [120, 150, 180])\nplt.savefig('sales.png')  # show() se PEHLE save karo!\nplt.show()"
      }
    ],
    traps: [
      "Trap 1 (`plt.show()` before `plt.savefig()`): `plt.show()` plot reset kar deta hai — baad me `savefig()` chalane par blank white image save hogi!",
      "Trap 2 (`im.crop(0, 50, 50, 50)` missing tuple): `crop()` ko 4 alag numbers nahi, **ek tuple** `im.crop((0, 50, 50, 100))` chahiye (double parentheses!).",
      "Trap 3 (`im.paste()` transparent PNG): Transparent logo paste karte waqt 3rd mask argument `im.paste(logo, (x, y), logo)` na do toh transparent background solid black/white ho jata hai!"
    ],
    practiceQA: [
      { q: "`ImageColor.getcolor('CornflowerBlue', 'RGBA')` kya deta hai?", a: "`(100, 149, 237, 255)`." },
      { q: "Matplotlib ke 4 chart functions?", a: "`plt.plot()`, `plt.scatter()`, `plt.bar()`, `plt.pie()`." },
      { q: "`plt.show()` ko do baar lagatar kyu nahi call kar sakte?", a: "Kyunki `plt.show()` graph data reset kar deta hai — dobara dikhane ke liye chart code fir chalana padta hai." }
    ],
    codeLab: {
      hasMissionTest: true,
      title: "Mission 21: Aspect-Ratio Resizer & Box Math",
      desc: "`fit_in_square(width, height, max_size=300)` likho (Book's Resize-and-Logo Project math!):\n- Agar `width > max_size` ya `height > max_size`, toh aspect ratio maintain karte hue `(new_w, new_h)` integers return karo.\n- Agar dono `<= max_size` hon, toh original `(width, height)` return karo.\nExample: `fit_in_square(600, 300, 300)` -> `(300, 150)`.",
      starterCode: "def fit_in_square(width, height, max_size=300):\n    # Book logic: agar width > height vs height >= width\n    pass\n\nprint(fit_in_square(600, 300, 300))\nprint(fit_in_square(200, 100, 300))",
      hint: "Agar `width > max_size or height > max_size`: agar `width > height` toh `height = int((max_size / width) * height); width = max_size`.",
      solution: "def fit_in_square(width, height, max_size=300):\n    if width > max_size or height > max_size:\n        if width > height:\n            height = int((max_size / width) * height)\n            width = max_size\n        else:\n            width = int((max_size / height) * width)\n            height = max_size\n    return (width, height)\n\nprint(fit_in_square(600, 300, 300))"
    },
    games: [
      {
        type: "bug",
        prompt: "`chart.png` bilkul blank white kyu save hua?",
        code: "plt.plot([1, 2, 3], [4, 5, 6])\nplt.show()\nplt.savefig('chart.png')",
        options: ["plt.show() graph data reset kar deta hai; savefig() ko show() se PEHLE call karo!", "savefig() sirf bar chart save karta hai", "Extension .jpg chahiye", "Koi bug nahi"],
        answer: 0,
        explain: "Hamesha `plt.savefig()` pehle aur `plt.show()` baad me call karo."
      },
      {
        type: "bug",
        prompt: "`im.crop(0, 0, 100, 100)` me TypeError kyu aaya?",
        code: "small = im.crop(0, 0, 100, 100)",
        options: ["crop() ko 1 tuple argument chahiye: im.crop((0, 0, 100, 100))", "Width pehle nahi aata", "Negative number chahiye", "crop() sirf square kat-ta hai"],
        answer: 0,
        explain: "Box tuple ke liye double brackets `((...))` zaroori hain."
      },
      {
        type: "fill",
        prompt: "Pillow me image ko resize karne ke baad file disk par save karne ka method?",
        code: "im.____('new_photo.png')",
        options: ["save", "write", "export", "savefig"],
        answer: 0,
        explain: "`im.save('filename.png')` Pillow Image ko save karta hai."
      },
      {
        type: "blocks",
        prompt: "Code Blocks Puzzle: Image open karke size dekh ke crop aur save karne ka order:",
        blocks: [
          "from PIL import Image",
          "im = Image.open('zophie.png')",
          "cropped = im.crop((10, 10, 200, 200))",
          "cropped.save('face.png')"
        ],
        explain: "Import PIL -> Image.open -> crop((...)) -> save()!"
      }
    ],
    flashcards: [
      { front: "Image me (0, 0) kahan hota hai aur Y kis taraf badhta hai?", back: "Top-left corner par `(0, 0)` hota hai, aur Y **niche** jaane par badhta hai." },
      { front: "`ImageDraw` object kaise milta hai?", back: "`draw = ImageDraw.Draw(im)` se." },
      { front: "`im.size` kya return karta hai?", back: "`(width, height)` 2-integer tuple." }
    ]
  },
  {
    id: 22,
    title: "Ch 22: Recognizing Text in Images (OCR — PyTesseract & NAPS2)",
    badge: "OCR Scanner",
    estTime: "18 min",
    xpReward: 300,
    analogy: {
      title: "60-Second Desi Analogy: Photo se Text Copy Karne Wali Aankh",
      text: "Scanned invoices, screenshots, ya image PDFs me text select/copy nahi hota. Is 3rd Edition ke brand-new chapter me **Tesseract OCR + `pytesseract`** image ko padh kar Python string me badal deta hai — aur agar OCR thodi spelling galti kare toh **LLM (AI)** ya **`NAPS2`** scanner se searchable PDF ban sakti hai!"
    },
    concepts: [
      {
        heading: "Tesseract, PyTesseract & Multi-Language OCR",
        points: [
          "Tesseract OCR engine separately install hota hai aur Python me `pytesseract` (Pillow `Image` ke saath) se chalta hai.",
          "`pytesseract.image_to_string(im)` Image object le kar extracted text string deta hai (default language: English `'eng'`).",
          "`pytesseract.get_languages()` installed language packs dikhata hai; multi-language ke liye `lang='eng+jpn'` ya `'eng+hin'` pass karte hain."
        ],
        code: "from PIL import Image\nimport pytesseract\nim = Image.open('scanned_bill.png')\ntext = pytesseract.image_to_string(im, lang='eng')"
      },
      {
        heading: "Preprocessing, Limitations, LLMs & NAPS2",
        points: [
          "**Limitation**: Tesseract **scanned typewritten documents** ke liye hai — street/camera photos ke liye nahi!",
          "**Preprocessing**: Grayscale, threshold (black & white contrast), aur resizing/upscaling se OCR accuracy 2x badh jati hai.",
          "**LLM Post-Processing**: OCR me `'1'` vs `'l'` ya `'0'` vs `'O'` jaisi chhoti galtiyan aati hain — AI/LLM prompt se turant clean ho jati hain.",
          "**NAPS2**: Scanner app jise Python `subprocess` se run karke multi-page **searchable OCR PDFs** auto-generate kar sakte ho!"
        ],
        code: "# Preprocessing example with Pillow:\ngray = im.convert('L')\nbw = gray.point(lambda x: 0 if x < 140 else 255, '1')"
      }
    ],
    traps: [
      "Trap 1 (`TesseractNotFoundError`): Sirf `pip install pytesseract` kaafi nahi — system par **Tesseract binary** install hona aur `tesseract_cmd` path set hona zaroori hai!",
      "Trap 2 (Camera photo expectation): Blur, tilted, ya colorful street signboard photos par Tesseract fail ho sakta hai; clear contrast grayscale scan best kaam karta hai.",
      "Trap 3 (Missing lang pack): `lang='hin'` chalane ke liye Hindi `.traineddata` pack installed hona chahiye (`get_languages()` se check karo)."
    ],
    practiceQA: [
      { q: "PyTesseract kis image library ke saath kaam karta hai aur main function kaunsa hai?", a: "`Pillow` (`PIL.Image`) ke saath, aur `pytesseract.image_to_string(im)` string return karta hai." },
      { q: "Kya Tesseract normal camera photographs ke text ke liye best hai?", a: "Nahi, Tesseract mainly scanned typewritten documents ke liye bana hai." },
      { q: "English aur Japanese dono detect karne ka argument aur NAPS2 ka use?", a: "`lang='eng+jpn'`, aur `NAPS2` Python se chalakar embedded OCR text wali PDFs banata hai." }
    ],
    codeLab: {
      hasMissionTest: true,
      title: "Mission 22: OCR Output Post-Processor",
      desc: "OCR se aksar noisy text aata hai. `fix_ocr_invoice_fields(lines)` likho:\n- `lines` list of OCR lines hai\n- Har line strip karo, `'O'` ko `'0'` nahi balki `Amount:` wali lines me `'Rs. '` ke baad wale `'O'` ko `'0'` aur `'l'` ko `'1'` me fix karo, aur dict `{key: value}` return karo jahan `:` split hota hai!",
      starterCode: "def fix_ocr_invoice_fields(lines):\n    # Example: ['Invoice: 102', 'Amount: Rs. 5O0'] -> {'Invoice': '102', 'Amount': 'Rs. 500'}\n    pass\n\nprint(fix_ocr_invoice_fields(['Invoice: 102', 'Amount: Rs. 5O0']))",
      hint: "Key/value split on `':'`, agar key == 'Amount' toh value ke number part me `.replace('O', '0').replace('l', '1')`!",
      solution: "def fix_ocr_invoice_fields(lines):\n    out = {}\n    for line in lines:\n        if ':' in line:\n            k, v = [p.strip() for p in line.split(':', 1)]\n            if k.lower() == 'amount':\n                v = v.replace('O', '0').replace('l', '1')\n            out[k] = v\n    return out\n\nprint(fix_ocr_invoice_fields(['Invoice: 102', 'Amount: Rs. 5O0']))"
    },
    games: [
      {
        type: "fill",
        prompt: "Pillow Image se OCR text string nikalne ka PyTesseract function?",
        code: "text = pytesseract.____(im)",
        options: ["image_to_string", "read_text", "extract_ocr", "scan_image"],
        answer: 0,
        explain: "`pytesseract.image_to_string(im)` Image object se text string return karta hai."
      },
      {
        type: "predict",
        prompt: "English aur Hindi dono ek saath OCR karne ka `lang` argument?",
        code: "pytesseract.image_to_string(im, lang=____)",
        options: ["'eng+hin'", "['eng', 'hin']", "'eng,hin'", "'both'"],
        answer: 0,
        explain: "Plus `+` sign se multiple language codes jode jaate hain (e.g. `'eng+jpn'`, `'eng+hin'`)."
      },
      {
        type: "bug",
        prompt: "`pip install pytesseract` karne ke baad bhi `TesseractNotFoundError` kyu aata hai?",
        code: "import pytesseract\npytesseract.image_to_string(im)",
        options: ["pytesseract sirf wrapper hai — Tesseract OCR engine alag se install aur PATH par hona zaroori hai", "Pillow install nahi hai", "Image PNG honi chahiye", "Python 3.15 me nahi chalta"],
        answer: 0,
        explain: "Tesseract engine OS par install hona chahiye tabhi `pytesseract` usse call kar pata hai."
      },
      {
        type: "blocks",
        prompt: "Code Blocks Puzzle: Image ko grayscale karke OCR chalane ka order:",
        blocks: [
          "from PIL import Image",
          "import pytesseract",
          "gray = Image.open('bill.png').convert('L')",
          "print(pytesseract.image_to_string(gray))"
        ],
        explain: "Import -> grayscale convert('L') -> image_to_string()!"
      }
    ],
    flashcards: [
      { front: "Installed Tesseract languages kaise check karein?", back: "`pytesseract.get_languages()`." },
      { front: "Tesseract kis type ki images par best chalta hai?", back: "Clean, high-contrast scanned typewritten documents." },
      { front: "NAPS2 automation se kya banta hai?", back: "Embedded searchable OCR text wali PDFs." }
    ]
  },
  {
    id: 23,
    title: "Ch 23: Controlling Keyboard & Mouse (PyAutoGUI)",
    badge: "GUI Bot",
    estTime: "24 min",
    xpReward: 300,
    analogy: {
      title: "60-Second Desi Analogy: Ghost Hands on Mouse & Keyboard",
      text: "Jab kisi purane desktop software me koi API ya CLI na ho, toh **`pyautogui`** aapke mouse aur keyboard ko control kar sakta hai — move, click, drag, scroll, screenshots, button image recognition, aur hotkeys (`Ctrl+C`)! Par hamesha **Fail-Safe** yaad rakhna!"
    },
    concepts: [
      {
        heading: "Fail-Safes, Mouse Coordinates, Move, Click & Drag",
        points: [
          "**Fail-Safe (Must Know!)**: Agar script pagal ho jaye aur mouse control chheen le, toh mouse ko tezi se **screen ke kisi bhi corner** par le jao — `FailSafeException` script ko turant rok dega!",
          "`pyautogui.PAUSE = 2` har PyAutoGUI call ke baad 2 second rukta hai.",
          "`pyautogui.size()` screen `(width, height)` deta hai; `pyautogui.position()` current mouse `(x, y)`.",
          "`moveTo(x, y)` **absolute** screen coordinates par le jata hai; `move(dx, dy)` current position se **relative** move karta hai! Same for `dragTo()` vs `drag()`, `click()`, `scroll()`."
        ],
        code: "import pyautogui\npyautogui.PAUSE = 1\nw, h = pyautogui.size()\n# pyautogui.moveTo(w // 2, h // 2, duration=0.5)"
      },
      {
        heading: "Screenshots, Image Recognition, Windows & Keyboard",
        points: [
          "`pyautogui.screenshot('screen.png')`; `pyautogui.locateOnScreen('btn.png')` screen par button dhoondhta hai.",
          "Windows control: `w = pyautogui.getWindowsWithTitle('Notepad')[0]` -> `w.activate()`.",
          "Typing & Keys: `pyautogui.write('Hello!')` / `typewrite()`, `pyautogui.press('left')`, `pyautogui.hotkey('ctrl', 'c')`.",
          "**Golden Rule**: Web browser control karne ke liye PyAutoGUI mat use karo — **Selenium/Playwright** use karo, kyunki PyAutoGUI blind click karta hai aur ek pop-up aane par poora flow bigad jata hai!"
        ],
        code: "import pyautogui\n# pyautogui.hotkey('ctrl', 'a')\n# pyautogui.press('enter')"
      }
    ],
    traps: [
      "Trap 1 (`PAUSE = 0` without failsafe): Bina pause ke fast clicks me user mouse corner tak nahi le ja pata — kam se kam `pyautogui.PAUSE = 0.5` ya `1` rakho!",
      "Trap 2 (`write('ctrl+c')` bug): `write()` literal letters type karta hai; special keys/shortcuts ke liye `press('enter')` aur `hotkey('ctrl', 'c')` use karo.",
      "Trap 3 (Using PyAutoGUI for websites): Screen resolution ya popup badalne par PyAutoGUI galat jagah click kar deta hai — websites ke liye Playwright/Selenium hi use karo."
    ],
    practiceQA: [
      { q: "Be-kaabu PyAutoGUI script ko turant kaise rokte hain?", a: "Mouse cursor ko screen ke kisi bhi corner par le ja kar (Fail-Safe)." },
      { q: "`moveTo()` aur `move()` me kya farq hai?", a: "`moveTo()` absolute `(x, y)` par jata hai; `move()` current mouse position se relative shift karta hai." },
      { q: "Browser automate karne ke liye PyAutoGUI ki jagah kya use karein aur kyu?", a: "Selenium ya Playwright — kyunki PyAutoGUI blind click karta hai aur pop-ups se fail ho sakta hai." }
    ],
    codeLab: {
      hasMissionTest: true,
      title: "Mission 23: Safe GUI Click Plan & Box Center Calculator",
      desc: "Image recognition (`locateOnScreen`) ek `(left, top, width, height)` box deta hai:\n1) `box_center(box)`: `(left, top, width, height)` se exact center `(cx, cy)` integers return karo.\n2) `clamp_coords(x, y, screen_w, screen_h)`: mouse ko corner failsafe `(0, 0)` se bachane ke liye coordinates ko `[10, screen_w - 10]` aur `[10, screen_h - 10]` ke beech clamp karo!",
      starterCode: "def box_center(box):\n    # (left, top, width, height) -> (cx, cy)\n    pass\n\ndef clamp_coords(x, y, screen_w, screen_h):\n    # 10 px safe margin rakho har edge se\n    pass\n\nprint(box_center((100, 200, 50, 30)))\nprint(clamp_coords(0, 5000, 1920, 1080))",
      hint: "`left + width // 2, top + height // 2` aur `max(10, min(x, screen_w - 10))`.",
      solution: "def box_center(box):\n    left, top, w, h = box\n    return (left + w // 2, top + h // 2)\n\ndef clamp_coords(x, y, screen_w, screen_h):\n    cx = max(10, min(x, screen_w - 10))\n    cy = max(10, min(y, screen_h - 10))\n    return (cx, cy)\n\nprint(box_center((100, 200, 50, 30)))"
    },
    games: [
      {
        type: "predict",
        prompt: "Agar PyAutoGUI script galat jagah click karne lage toh emergency stop kaise karoge?",
        code: "# Script moving mouse uncontrollably",
        options: ["Mouse ko screen ke kisi bhi corner me le jao (Fail-Safe)", "Monitor off karo", "Mouse ulta pakdo", "Spacebar dabao"],
        answer: 0,
        explain: "PyAutoGUI ka built-in Fail-Safe corner `(0, 0)` ya kisi bhi corner par mouse aate hi exception raise karke ruk jata hai."
      },
      {
        type: "fill",
        prompt: "Notepad window find karke usko front par laane ke 2 methods?",
        code: "w = pyautogui.____('Notepad')[0]\nw.activate()",
        options: ["getWindowsWithTitle", "findWindow", "openWindow", "locateWindow"],
        answer: 0,
        explain: "`pyautogui.getWindowsWithTitle('Notepad')` matching windows ki list deta hai."
      },
      {
        type: "bug",
        prompt: "`pyautogui.write('left')` arrow key kyu nahi dabata?",
        code: "pyautogui.write('left')",
        options: ["write('left') L-E-F-T letters type karta hai; key dabane ke liye press('left') ya write(['left']) chahiye!", "SyntaxError", "Sirf capital 'LEFT' chalta hai", "hotkey use karna hoga"],
        answer: 0,
        explain: "String pass karne par `write()` text type karta hai; special key press ke liye `press('left')` use hota hai."
      },
      {
        type: "blocks",
        prompt: "Code Blocks Puzzle: Safe pause ke saath Ctrl+C hotkey chalane ka order:",
        blocks: [
          "import pyautogui",
          "pyautogui.PAUSE = 1",
          "pyautogui.hotkey('ctrl', 'c')",
          "pyautogui.screenshot('done.png')"
        ],
        explain: "Import -> PAUSE safety -> hotkey -> screenshot!"
      }
    ],
    flashcards: [
      { front: "`pyautogui.size()` aur `pyautogui.position()` kya dete hain?", back: "Screen resolution `(width, height)` aur current cursor `(x, y)`." },
      { front: "`dragTo()` vs `drag()`?", back: "`dragTo()` absolute `(x, y)` par drag karta hai; `drag()` relative offset se." },
      { front: "`pyautogui.PAUSE = 2` kya karta hai?", back: "Har PyAutoGUI function call ke baad 2 second ka pause rakhta hai." }
    ]
  },
  {
    id: 24,
    title: "Ch 24: Text-to-Speech (pyttsx3) & Speech Recognition (Whisper)",
    badge: "Voice Master",
    estTime: "20 min",
    xpReward: 300,
    analogy: {
      title: "60-Second Desi Analogy: Bolne aur Sunne Wala Offline Assistant",
      text: "Book ka final chapter (3rd Edition Brand New!) aapke Python scripts ko **awaaz aur kaan** deta hai — aur wo bhi **100% OFFLINE** (bina kisi paid cloud API ke)! **`pyttsx3`** text ko bol kar `.wav` audio banata hai, **`openai-whisper`** kisi bhi audio/video ko text aur `.srt`/`.vtt` subtitles me transcribe karta hai, aur **`yt-dlp`** videos download karta hai!"
    },
    concepts: [
      {
        heading: "Offline Text-to-Speech with pyttsx3",
        points: [
          "`import pyttsx3` -> `engine = pyttsx3.init()` -> `engine.say('Hello Boss!')` -> `engine.runAndWait()`.",
          "Speed control: `engine.setProperty('rate', 300)` (words per minute).",
          "Save audio file: `engine.save_to_file('Text here', 'speech.wav')` (WAV format me save hota hai!).",
          "100% offline OS voices use karta hai aur multiple languages support karta hai."
        ],
        code: "import pyttsx3\nengine = pyttsx3.init()\nengine.setProperty('rate', 180)\nengine.say('Automation complete!')\nengine.runAndWait()"
      },
      {
        heading: "Offline Speech Recognition (Whisper), Subtitles & yt-dlp",
        points: [
          "`import whisper` -> `model = whisper.load_model('base')` (`'base'` default model hai; `'tiny'`, `'small'`, `'medium'`, `'large'` bhi hain).",
          "`result = model.transcribe('audio.mp3')` -> `result['text']` aur `result['segments']` (timestamps ke saath!).",
          "100% offline chalta hai aur multi-language (Hindi/English/etc.) support karta hai!",
          "Subtitles: Segments se **SRT** (`SubRip`) aur **VTT** (`WebVTT`) subtitle files auto-generate hoti hain.",
          "`yt-dlp`: YouTube aur hundreds of video websites se video/audio download karta hai (YouTube Transcriber project!)."
        ],
        code: "import whisper\nmodel = whisper.load_model('base')\nres = model.transcribe('lecture.mp3')\nprint(res['text'])"
      }
    ],
    traps: [
      "Trap 1 (Missing `engine.runAndWait()`): `engine.say('Hi')` ke baad `engine.runAndWait()` na lagao toh awaaz bilkul nahi aayegi!",
      "Trap 2 (NumPy 2.x crash with Whisper on Windows): Appendix A ke mutabik Whisper install karte waqt NumPy 2 crash kare toh `pip install \"numpy<2\"` lagao.",
      "Trap 3 (`.mp3` in `pyttsx3.save_to_file`): `pyttsx3` `.wav` format me save karta hai!"
    ],
    practiceQA: [
      { q: "pyttsx3 me speaking speed 300 wpm karne aur audio save format?", a: "`engine.setProperty('rate', 300)` aur **WAV** audio format." },
      { q: "Kya pyttsx3 aur Whisper ko internet ki zaroorat hai, aur kya sirf English chalti hai?", a: "Nahi — dono 100% offline chalte hain aur multiple languages support karte hain!" },
      { q: "Whisper ka default model, 2 subtitle formats, aur yt-dlp?", a: "`'base'` model, **SRT** aur **VTT** subtitles, aur `yt-dlp` hundreds of video sites se download karta hai." }
    ],
    codeLab: {
      hasMissionTest: true,
      title: "Mission 24: Whisper Segment-to-SRT Subtitle Formatter",
      desc: "Whisper `segments` deta hai jaise `[{'start': 0.0, 'end': 2.5, 'text': 'Hello Boss'}]`. `format_srt_timestamp(seconds)` likho jo seconds (`2.5` ya `65.125`) ko exact SRT format `'00:00:02,500'` / `'00:01:05,125'` me badle!",
      starterCode: "def format_srt_timestamp(seconds):\n    # HH:MM:SS,mmm format return karo\n    pass\n\nprint(format_srt_timestamp(2.5))\nprint(format_srt_timestamp(3665.125))",
      hint: "`ms = round((seconds % 1) * 1000)`, total sec = `int(seconds)`, `hrs = total // 3600`, `mins = (total % 3600) // 60`, `secs = total % 60`, format `{hrs:02d}:{mins:02d}:{secs:02d},{ms:03d}`.",
      solution: "def format_srt_timestamp(seconds):\n    total_ms = round(seconds * 1000)\n    ms = total_ms % 1000\n    total_s = total_ms // 1000\n    hrs = total_s // 3600\n    mins = (total_s % 3600) // 60\n    secs = total_s % 60\n    return f'{hrs:02d}:{mins:02d}:{secs:02d},{ms:03d}'\n\nprint(format_srt_timestamp(2.5))\nprint(format_srt_timestamp(3665.125))"
    },
    games: [
      {
        type: "predict",
        prompt: "`pyttsx3` audio file kis format me save karta hai aur kya internet chahiye?",
        code: "engine.save_to_file('Hello', 'voice.____')",
        options: ["WAV format, 100% offline", "MP3 format, internet required", "OGG format, API key required", "AAC format, offline"],
        answer: 0,
        explain: "`pyttsx3` WAV audio format me save karta hai aur bina internet ke offline chalta hai."
      },
      {
        type: "fill",
        prompt: "Whisper ka default model naam kya hai?",
        code: "model = whisper.load_model('____')",
        options: ["base", "tiny", "default", "gpt"],
        answer: 0,
        explain: "Whisper ka default model `'base'` hota hai."
      },
      {
        type: "bug",
        prompt: "`engine.say('Hello')` chalane par speaker se awaaz kyu nahi aayi?",
        code: "import pyttsx3\nengine = pyttsx3.init()\nengine.say('Hello Boss')",
        options: ["engine.runAndWait() call karna bhool gaye!", "say() sirf file banata hai", "rate set nahi kiya", "internet off hai"],
        answer: 0,
        explain: "`say()` sirf queue me daalta hai; bolne ke liye `engine.runAndWait()` zaroori hai."
      },
      {
        type: "blocks",
        prompt: "Code Blocks Puzzle: Whisper se audio file transcribe karne ka order:",
        blocks: [
          "import whisper",
          "model = whisper.load_model('base')",
          "result = model.transcribe('audio.mp3')",
          "print(result['text'])"
        ],
        explain: "Import -> load_model('base') -> transcribe() -> result['text']!"
      }
    ],
    flashcards: [
      { front: "Do common subtitle file formats?", back: "**SRT** (SubRip) aur **VTT** (WebVTT)." },
      { front: "Kya `yt-dlp` sirf YouTube par chalta hai?", back: "Nahi! Hundreds of video websites support karta hai." },
      { front: "Windows par Whisper NumPy 2.x crash fix?", back: "`pip install \"numpy<2\"`." }
    ]
  },
  {
    id: 25,
    title: "App A: Installing Third-Party Packages (pip, venv & Setup)",
    badge: "Setup Master",
    estTime: "12 min",
    xpReward: 100,
    analogy: {
      title: "60-Second Desi Analogy: Python ka Free App Store (PyPI)",
      text: "Python ki standard library me bahut tools hain, par Excel, Scraping, PDF, OCR aur GUI automation ke liye aapko third-party packages chahiye. **`pip`** PyPI (Python Package Index) app store se exact compatible versions 1 command me install kar deta hai!"
    },
    concepts: [
      {
        heading: "1-Command Book Bundle & Virtual Environments",
        points: [
          "Poori book ke saare compatible packages ek saath install karne ka official shortcut: `python -m pip install automateboringstuff3`.",
          "Exact version lock: `pip install send2trash==1.8.3` (`==` se exact version install hota hai).",
          "Playwright browsers alag se install hote hain: `playwright install`.",
          "Heavy AI/OCR packages alag install hote hain: `pip install pytesseract==0.3.10` aur `pip install openai-whisper==20231117` (Windows par agar NumPy crash ho toh `pip install \"numpy<2\"`).",
          "Key Bundle Packages: `beautifulsoup4`, `matplotlib`, `openpyxl`, `pdfminer.six`, `pillow`, `playsound3`, `playwright`, `PyPDF`, `python-docx`, `pyttsx3`, `requests`, `selenium`, `send2trash`, `xmltodict`, `bext`, `ezgmail`, `ezsheets`, `humre`, `pyautogui`, `pymsgbox`, `pyperclip`, `pyperclipimg`, `yt-dlp`."
        ],
        code: "python -m venv .venv\n.venv\\Scripts\\activate\npython -m pip install automateboringstuff3\nplaywright install"
      }
    ],
    traps: [
      "Trap 1 (Forgetting `playwright install`): Sirf `pip install playwright` se browser binaries download nahi hotin — `playwright install` bhi chalana padta hai.",
      "Trap 2 (NumPy 2.x with Whisper): Windows par `openai-whisper==20231117` ke saath NumPy 2 crash de toh `pip install \"numpy<2\"` chalao.",
      "Trap 3 (`pip` not in PATH): `python -m pip install ...` hamesha chalta hai chahe `pip` PATH me na ho!"
    ],
    practiceQA: [
      { q: "Poori 3rd Edition book ke compatible packages ek saath kaise install karein?", a: "`python -m pip install automateboringstuff3`." },
      { q: "Kaunse 2 heavy packages `automateboringstuff3` me included nahi hain?", a: "`pytesseract` aur `openai-whisper`." }
    ],
    codeLab: {
      hasMissionTest: false,
      title: "Setup Verification Playground",
      desc: "Check karo aapke current Python me kaunse standard libraries ready hain (ye hamesha built-in hoti hain!).",
      starterCode: "import sys, re, pathlib, sqlite3, csv, json, zipfile, datetime\nprint('Python Version:', sys.version.split()[0])\nprint('Built-in Core Modules Ready: OK!')",
      hint: "Bas 'Run Code' dabao!",
      solution: "import sys, sqlite3, csv, json\nprint(sys.version.split()[0])"
    },
    games: [
      {
        type: "fill",
        prompt: "Poori book ke packages ek command me install karne wala meta-package?",
        code: "python -m pip install ____",
        options: ["automateboringstuff3", "atbs-all", "python-automate", "sweigart3"],
        answer: 0,
        explain: "Al Sweigart ne `automateboringstuff3` package publish kiya hai jo saare compatible versions install karta hai."
      },
      {
        type: "predict",
        prompt: "Playwright pip install ke baad kaunsa extra command chalana mandatory hai?",
        code: "pip install playwright\n# Next step?",
        options: ["playwright install", "playwright init", "playwright build", "Kuch nahi"],
        answer: 0,
        explain: "`playwright install` Chromium/Firefox/WebKit browser binaries download karta hai."
      }
    ],
    flashcards: [
      { front: "Exact package version install karne ka syntax?", back: "`pip install package==version` (double equals `==`)." },
      { front: "Agar `pip` terminal me recognize na ho toh best fallback command?", back: "`python -m pip install <package>`." }
    ]
  }
);

window.ATBS_DATA.bossExams = {
  level1: window.ATBS_DATA.bossExam,
  level2: [
    {
      type: "predict",
      prompt: "Level 2 Q1: Output kya hoga?",
      code: "a = [1, 2, 3]\nb = a\nb.append(4)\nprint(len(a))",
      options: ["4", "3", "Error", "None"],
      answer: 0,
      explain: "`b = a` same list reference share karta hai, isliye `b.append(4)` ne `a` ko bhi length 4 kar diya."
    },
    {
      type: "bug",
      prompt: "Level 2 Q2: Single-item tuple bug kya hai?",
      code: "t = (99)\nprint(type(t))",
      options: ["Trailing comma missing! (99,) likho warna int banega", "Square brackets lagao", "SyntaxError", "Koi bug nahi"],
      answer: 0,
      explain: "1-element tuple hamesha `(99,)` likha jata hai."
    },
    {
      type: "predict",
      prompt: "Level 2 Q3: Dict lookup:",
      code: "d = {'a': 1}\nd.setdefault('a', 99)\nprint(d.get('b', 0), d['a'])",
      options: ["0 1", "0 99", "None 1", "KeyError"],
      answer: 0,
      explain: "`'a'` pehle se tha toh 1 hi raha; `'b'` missing tha toh `.get('b', 0)` ne 0 diya."
    },
    {
      type: "predict",
      prompt: "Level 2 Q4: Regex greedy vs non-greedy:",
      code: "import re\nprint(re.findall(r'\\(.*?\\)', '(x) and (y)'))",
      options: ["['(x)', '(y)']", "['(x) and (y)']", "['x', 'y']", "[]"],
      answer: 0,
      explain: "`.*?` non-greedy hai, pehle `)` par ruk kar 2 alag matches deta hai."
    },
    {
      type: "fill",
      prompt: "Level 2 Q5: Recycle Bin me safely delete karne wala package?",
      code: "import ____\nsend2trash.send2trash('temp.txt')",
      options: ["send2trash", "shutil", "zipfile", "pathlib"],
      answer: 0,
      explain: "`send2trash` permanent delete ki jagah Recycle Bin me bhejta hai."
    },
    {
      type: "predict",
      prompt: "Level 2 Q6: Pathlib stem vs suffix:",
      code: "from pathlib import Path\np = Path('docs/bill.pdf')\nprint(p.stem, p.suffix)",
      options: ["bill .pdf", "bill.pdf .pdf", "docs bill", "bill pdf"],
      answer: 0,
      explain: "`.stem` bina extension naam (`bill`) aur `.suffix` extension (`.pdf`) deta hai."
    }
  ],
  level3: [
    {
      type: "predict",
      prompt: "Level 3 Q1: `sys.argv` for `python run.py fast`:",
      code: "# python run.py fast",
      options: ["['run.py', 'fast']", "['fast']", "['python', 'run.py', 'fast']", "Error"],
      answer: 0,
      explain: "`sys.argv[0]` script naam aur uske baad arguments hote hain."
    },
    {
      type: "fill",
      prompt: "Level 3 Q2: Requests download verify karne ke liye?",
      code: "res = requests.get(url)\nres.____()",
      options: ["raise_for_status", "check_ok", "status_code", "verify"],
      answer: 0,
      explain: "`res.raise_for_status()` error status par exception raise karta hai."
    },
    {
      type: "bug",
      prompt: "Level 3 Q3: OpenPyXL cell read me `data_only=True` kyu chahiye?",
      code: "wb = openpyxl.load_workbook('totals.xlsx')\nprint(wb.active['B9'].value)  # prints '=SUM(B1:B8)'",
      options: ["Default load formula text deta hai; calculated value ke liye data_only=True lagao", "B9 wrong format hai", "wb.active wrong hai", "save() nahi kiya"],
      answer: 0,
      explain: "`data_only=True` Excel formula ka calculated number return karta hai."
    },
    {
      type: "predict",
      prompt: "Level 3 Q4: SQLite in-memory database:",
      code: "conn = sqlite3.connect(':memory:')",
      options: ["RAM me fast temporary DB banata hai", "Disk par ':memory:' file banata hai", "Crash hoga", "Sirf read-only DB hai"],
      answer: 0,
      explain: "`':memory:'` in-memory SQLite database banata hai."
    },
    {
      type: "predict",
      prompt: "Level 3 Q5: JSON conversion:",
      code: "import json\nprint(json.dumps({'x': None, 'ok': True}))",
      options: ["{\"x\": null, \"ok\": true}", "{\"x\": None, \"ok\": True}", "{'x': null, 'ok': true}", "Error"],
      answer: 0,
      explain: "JSON me `None` -> `null`, `True` -> `true`, aur double quotes lagte hain."
    },
    {
      type: "fill",
      prompt: "Level 3 Q6: Word `.docx` me bold attribute kis object par hota hai?",
      code: "run_obj.____ = True",
      options: ["bold", "font_bold", "strong", "weight"],
      answer: 0,
      explain: "`Run` objects par `.bold = True / False / None` hota hai."
    }
  ],
  level4: [
    {
      type: "predict",
      prompt: "Level 4 Q1: `datetime.datetime(2019, 1, 7).weekday()` (Monday):",
      code: "datetime.datetime(2019, 1, 7).weekday()",
      options: ["0", "1", "7", "'Monday'"],
      answer: 0,
      explain: "`weekday()` me Monday = 0, Tuesday = 1 ... Sunday = 6."
    },
    {
      type: "fill",
      prompt: "Level 4 Q2: `ntfy` push notification bhejne ki library?",
      code: "import ____\nrequests.post('https://ntfy.sh/topic', data='Hi')",
      options: ["requests", "ezgmail", "ntfy", "urllib3"],
      answer: 0,
      explain: "Book me `requests.post(...)` se `ntfy` notifications bheje jaate hain."
    },
    {
      type: "bug",
      prompt: "Level 4 Q3: Matplotlib chart blank kyu save hua?",
      code: "plt.bar(['A','B'], [1,2])\nplt.show()\nplt.savefig('b.png')",
      options: ["plt.show() graph reset kar deta hai; savefig() pehle call karo", "bar() save nahi hota", "PNG invalid hai", "plt.close() missing"],
      answer: 0,
      explain: "Hamesha `plt.savefig()` ko `plt.show()` se pehle call karo."
    },
    {
      type: "fill",
      prompt: "Level 4 Q4: PyTesseract se image text nikalne ka function?",
      code: "pytesseract.____(im, lang='eng+hin')",
      options: ["image_to_string", "ocr_read", "to_text", "scan"],
      answer: 0,
      explain: "`image_to_string()` Image object ko text string me badalta hai."
    },
    {
      type: "predict",
      prompt: "Level 4 Q5: PyAutoGUI emergency stop kaise hota hai?",
      code: "# Fail-safe trigger",
      options: ["Mouse ko screen ke kisi bhi corner me le jao", "Esc dabao", "F5 dabao", "Click 3 times"],
      answer: 0,
      explain: "Screen ke kisi bhi corner par cursor pahunchte hi FailSafeException trigger hota hai."
    },
    {
      type: "predict",
      prompt: "Level 4 Q6: `pyttsx3` kis format me audio save karta hai aur Whisper ka default model?",
      code: "# Ch 24 TTS & Speech",
      options: ["WAV format & 'base' model", "MP3 format & 'large' model", "WAV format & 'tiny' model", "OGG format & 'medium'"],
      answer: 0,
      explain: "`pyttsx3` `.wav` me save karta hai aur Whisper ka default model `'base'` hai."
    }
  ]
};
