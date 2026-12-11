"""Lightweight local web server + safe Python runner for Easy Book Learning."""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import subprocess
import sys
import tempfile

ROOT_DIR = Path(__file__).resolve().parent
ARENA_DIR = ROOT_DIR / "arena"
PORT = 8550

MISSION_TESTS = {
    1: """
assert receipt_summary("Pen", 10, 2) == "2x Pen = Rs 23.6", f"Expected '2x Pen = Rs 23.6', got {receipt_summary('Pen', 10, 2)!r}"
assert receipt_summary("Notebook", 50, 3) == "3x Notebook = Rs 177.0", f"Expected '3x Notebook = Rs 177.0', got {receipt_summary('Notebook', 50, 3)!r}"
assert receipt_summary("Cable", 99.5, 1) == "1x Cable = Rs 117.41", f"Expected '1x Cable = Rs 117.41', got {receipt_summary('Cable', 99.5, 1)!r}"
print("PASS: Ch 1 Mission 100% sahi hai!")
""",
    2: """
assert classify_age(5) == "Kid", f"age 5 par 'Kid' chahiye, mila {classify_age(5)!r}"
assert classify_age(25) == "Adult", f"age 25 par 'Adult' chahiye, mila {classify_age(25)!r}"
assert classify_age(150) == "Grannie", f"age 150 par 'Grannie' chahiye, mila {classify_age(150)!r}"
assert classify_age(3000) == "Vampire", f"age 3000 par 'Vampire' chahiye (elif order check karo!), mila {classify_age(3000)!r}"
assert shipping_fee(500, False) == 60, "500 non-VIP par 60 chahiye"
assert shipping_fee(1000, False) == 0, "1000+ order par free (0) chahiye"
assert shipping_fee(200, True) == 0, "VIP user par free (0) chahiye"
print("PASS: Ch 2 Flow Control Mission 100% sahi hai!")
""",
    3: """
assert sum_evens(6) == 12, f"sum_evens(6) should be 12, got {sum_evens(6)!r}"
assert sum_evens(1) == 0, f"sum_evens(1) should be 0, got {sum_evens(1)!r}"
assert sum_evens(10) == 30, f"sum_evens(10) should be 30, got {sum_evens(10)!r}"
assert countdown_list(4) == [4, 3, 2, 1], f"countdown_list(4) should be [4, 3, 2, 1], got {countdown_list(4)!r}"
assert countdown_list(0) == [], f"countdown_list(0) should be [], got {countdown_list(0)!r}"
print("PASS: Ch 3 Loops Mission 100% sahi hai!")
""",
    4: """
assert collatz(3) == 10, f"collatz(3) should be 10, got {collatz(3)!r}"
assert collatz(10) == 5, f"collatz(10) should be 5, got {collatz(10)!r}"
assert safe_divide(10, 2) == 5.0, f"safe_divide(10, 2) should be 5.0, got {safe_divide(10, 2)!r}"
assert safe_divide(10, 0) == "Zero se divide nahi ho sakta", "Zero division message match nahi hua"
assert safe_divide("10", 2) == "Invalid input", "TypeError par 'Invalid input' return hona chahiye"
print("PASS: Ch 4 Functions Mission 100% sahi hai!")
""",
    5: """
assert coin_toss_result(1, "heads") is True, "1 aur 'heads' True hona chahiye"
assert coin_toss_result(0, "Tails") is True, "0 aur 'Tails' True hona chahiye"
assert coin_toss_result(1, "tails") is False, "1 aur 'tails' False hona chahiye"
assert validated_box("*", 4, 2) == "****", "validated_box('*', 4, 2) should be '****'"
raised_sym = False
try:
    validated_box("**", 4, 2)
except ValueError:
    raised_sym = True
assert raised_sym, "Symbol length != 1 par ValueError raise hona chahiye"
raised_dim = False
try:
    validated_box("*", 1, 2)
except ValueError:
    raised_dim = True
assert raised_dim, "width < 2 par ValueError raise hona chahiye"
print("PASS: Ch 5 Debugging Mission 100% sahi hai!")
""",
    6: """
assert comma_code(['apples', 'bananas', 'tofu', 'cats']) == 'apples, bananas, tofu, and cats'
assert comma_code(['apples']) == 'apples'
assert comma_code([]) == ''
print("PASS: Ch 6 Lists Mission 100% sahi hai!")
""",
    7: """
res = add_to_inventory({'gold coin': 42, 'rope': 1}, ['gold coin', 'dagger', 'gold coin'])
assert res == {'gold coin': 44, 'rope': 1, 'dagger': 1}, f"Got {res}"
print("PASS: Ch 7 Dictionaries Mission 100% sahi hai!")
""",
    8: """
assert format_price_row('Chai', 15) == 'Chai...........  Rs 15.00', f"Got {format_price_row('Chai', 15)!r}"
assert clean_username('  Boss07  ') == 'boss07'
assert clean_username('bad user!') == 'INVALID'
assert clean_username('   ') == 'INVALID'
print("PASS: Ch 8 Strings Mission 100% sahi hai!")
""",
    9: """
emails = extract_emails('Mail boss@test.com or hr@co.in!')
assert emails == ['boss@test.com', 'hr@co.in'], f"Got {emails}"
assert is_strong_password('Pass1234') is True
assert is_strong_password('weakpass') is False
assert is_strong_password('SHORT1a') is False
assert is_strong_password('ALLCAPS123') is False
print("PASS: Ch 9 Regex Mission 100% sahi hai!")
""",
    10: """
assert path_info('data/sales.csv') == ('sales', '.csv', 'data'), f"Got {path_info('data/sales.csv')}"
assert count_matching_lines('Error 1\\nAll ok\\nerror 2', 'error') == 2
print("PASS: Ch 10 Files & Pathlib Mission 100% sahi hai!")
""",
    11: """
res = create_and_list_zip({'b.txt': 'hi', 'a.txt': 'hello'})
assert res == ['a.txt', 'b.txt'], f"Got {res}"
print("PASS: Ch 11 Organizing Files & ZIP Mission 100% sahi hai!")
""",
    12: """
assert parse_cli_args(['tool.py', '--upper', 'hello', 'boss']) == 'HELLO BOSS'
assert parse_cli_args(['tool.py', 'hello', 'boss']) == 'hello boss'
assert parse_cli_args(['tool.py', '-u', 'ok']) == 'OK'
assert parse_cli_args(['tool.py']) == 'NO_INPUT'
print("PASS: Ch 12 CLI Args Mission 100% sahi hai!")
""",
    13: """
links = extract_links('<a href="https://a.com">A</a> <a href="https://b.com">B</a>')
assert links == ['https://a.com', 'https://b.com'], f"Got {links}"
assert weather_summary('{"city": "Gurugram", "temp_c": 24}') == 'Gurugram: 24C'
print("PASS: Ch 13 Web Scraping & API Mission 100% sahi hai!")
""",
    14: """
assert col_to_num('A') == 1 and col_to_num('M') == 13 and col_to_num('AA') == 27
upd = build_price_update([['Celery', 1.10], ['Apple', 2.0]], {'Celery': 1.19})
assert upd == [['Celery', 1.19], ['Apple', 2.0]], f"Got {upd}"
print("PASS: Ch 14 Excel Logic Mission 100% sahi hai!")
""",
    15: """
assert find_total_mismatch([[2, 50, 100], [3, 40, 110], [5, 10, 50]]) == [1]
assert find_total_mismatch([[1, 10, 10]]) == []
print("PASS: Ch 15 Google Sheets Audit Mission 100% sahi hai!")
""",
    16: """
assert setup_and_query_orders() == ['Cap', 'Shirt'], f"Got {setup_and_query_orders()}"
print("PASS: Ch 16 SQLite CRUD Mission 100% sahi hai!")
""",
    17: """
assert clean_extracted_text('  Line 1  \\n\\n   \\nLine 2 ') == 'Line 1\\nLine 2'
assert make_outline([(0, 'Report'), (1, 'Sales')]) == '# Report\\n## Sales'
print("PASS: Ch 17 PDF/Word Formatter Mission 100% sahi hai!")
""",
    18: """
import json as _j
out = _j.loads(csv_to_json_records('name,qty\\nPen,5\\nBook,2'))
assert out == [{'name': 'Pen', 'qty': '5'}, {'name': 'Book', 'qty': '2'}], f"Got {out}"
print("PASS: Ch 18 CSV-to-JSON Mission 100% sahi hai!")
""",
    19: """
assert is_friday_13(2026, 11) is True
assert is_friday_13(2026, 12) is False
assert add_days_formatted('2026-12-11', 20) == '2026-12-31'
print("PASS: Ch 19 Time & Datetime Mission 100% sahi hai!")
""",
    20: """
req = build_ntfy_request('my_topic', 'Done!', 'high')
assert req == {'url': 'https://ntfy.sh/my_topic', 'data': 'Done!', 'headers': {'Priority': 'high'}}
senders = find_unsubscribe_senders([{'sender': 'a@x.com', 'body': 'Click Unsubscribe'}, {'sender': 'b@x.com', 'body': 'Hi'}])
assert senders == ['a@x.com']
print("PASS: Ch 20 Notifications & Email Filter Mission 100% sahi hai!")
""",
    21: """
assert fit_in_square(600, 300, 300) == (300, 150)
assert fit_in_square(300, 600, 300) == (150, 300)
assert fit_in_square(200, 100, 300) == (200, 100)
print("PASS: Ch 21 Image Resize Math Mission 100% sahi hai!")
""",
    22: """
res = fix_ocr_invoice_fields(['Invoice: 102', 'Amount: Rs. 5O0', 'Qty: l0'])
assert res['Invoice'] == '102' and res['Amount'] == 'Rs. 500', f"Got {res}"
print("PASS: Ch 22 OCR Post-Processor Mission 100% sahi hai!")
""",
    23: """
assert box_center((100, 200, 50, 30)) == (125, 215)
assert clamp_coords(0, 5000, 1920, 1080) == (10, 1070)
print("PASS: Ch 23 GUI Coords Mission 100% sahi hai!")
""",
    24: """
assert format_srt_timestamp(2.5) == '00:00:02,500'
assert format_srt_timestamp(3665.125) == '01:01:05,125'
print("PASS: Ch 24 Whisper SRT Formatter Mission 100% sahi hai!")
""",
}


def run_python_code(code: str, mission_id: int | None = None) -> dict:
    """Execute user Python code safely in a short-lived subprocess with timeout."""
    full_code = code
    if mission_id is not None:
        if mission_id not in MISSION_TESTS:
            return {"ok": False, "stdout": "", "stderr": "Mission test not found."}
        full_code = f"{code}\n\n# --- Auto Test Suite ---\n{MISSION_TESTS[mission_id]}"

    with tempfile.NamedTemporaryFile("w", suffix=".py", delete=False, encoding="utf-8") as tmp:
        tmp.write(full_code)
        tmp_path = Path(tmp.name)

    try:
        proc = subprocess.run(
            [sys.executable, str(tmp_path)],
            capture_output=True,
            text=True,
            timeout=3,
        )
        return {
            "ok": proc.returncode == 0,
            "stdout": proc.stdout.strip(),
            "stderr": proc.stderr.strip(),
        }
    except subprocess.TimeoutExpired:
        return {
            "ok": False,
            "stdout": "",
            "stderr": "Timeout (3s): Shayad infinite loop ban gaya! Condition update ho rahi hai ya nahi check karo.",
        }
    finally:
        tmp_path.unlink(missing_ok=True)


class ArenaHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ARENA_DIR), **kwargs)

    def log_message(self, format, *args):
        return

    def _send_json(self, status: int, payload: dict) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path == "/api/health":
            self._send_json(200, {"status": "ok", "python": sys.version.split()[0]})
            return
        super().do_GET()

    def do_POST(self):
        if self.path not in {"/api/run", "/api/check"}:
            self._send_json(404, {"error": "Not found"})
            return

        length = int(self.headers.get("Content-Length", "0"))
        raw = self.rfile.read(length)
        try:
            data = json.loads(raw.decode("utf-8"))
        except json.JSONDecodeError:
            self._send_json(400, {"ok": False, "stderr": "Invalid JSON request"})
            return

        code = str(data.get("code", ""))
        mission_id = data.get("missionId") if self.path == "/api/check" else None
        result = run_python_code(code, mission_id=mission_id)
        self._send_json(200, result)


if __name__ == "__main__":
    server = ThreadingHTTPServer(("127.0.0.1", PORT), ArenaHandler)
    print(f"Easy Book Learning Arena live at http://127.0.0.1:{PORT}/")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
