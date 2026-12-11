"""Auto-grader for Easy Book Learning (ATBS 3rd Ed - Level 1 Missions)."""

import importlib.util
from pathlib import Path
import sys

MY_CODE_DIR = Path(__file__).resolve().parent / "my_code"


def load_module(filename: str):
    path = MY_CODE_DIR / filename
    spec = importlib.util.spec_from_file_location(filename[:-3], path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def check_ch01() -> bool:
    mod = load_module("ch01_mission.py")
    tests = [
        (("Pen", 10, 2), "2x Pen = Rs 23.6"),
        (("Notebook", 50, 3), "3x Notebook = Rs 177.0"),
        (("Cable", 99.5, 1), "1x Cable = Rs 117.41"),
    ]
    for args, expected in tests:
        got = mod.receipt_summary(*args)
        if got != expected:
            print(f"[FAIL ch01] receipt_summary{args} -> Expected {expected!r}, got {got!r}")
            print("Hint: round(price * qty * 1.18, 2) aur f-string use karo!")
            return False
    print("[PASS ch01] Shabaash! Chapter 1 Mission 100% pass (+100 Lab XP).")
    return True


def check_ch02() -> bool:
    mod = load_module("ch02_mission.py")
    age_tests = [(5, "Kid"), (25, "Adult"), (150, "Grannie"), (3000, "Vampire")]
    for age, expected in age_tests:
        got = mod.classify_age(age)
        if got != expected:
            print(f"[FAIL ch02] classify_age({age}) -> Expected {expected!r}, got {got!r}")
            print("Hint: elif age > 2000 ko elif age > 100 se PEHLE rakho!")
            return False

    ship_tests = [((500, False), 60), ((1000, False), 0), ((200, True), 0)]
    for args, expected in ship_tests:
        got = mod.shipping_fee(*args)
        if got != expected:
            print(f"[FAIL ch02] shipping_fee{args} -> Expected {expected!r}, got {got!r}")
            return False

    print("[PASS ch02] Zabardast! Chapter 2 Flow Control Mission 100% pass (+100 Lab XP).")
    return True


def check_ch03() -> bool:
    mod = load_module("ch03_mission.py")
    if mod.sum_evens(6) != 12 or mod.sum_evens(1) != 0 or mod.sum_evens(10) != 30:
        print("[FAIL ch03] sum_evens() fail hua. Hint: range(2, n + 1, 2) try karo!")
        return False
    if mod.countdown_list(4) != [4, 3, 2, 1] or mod.countdown_list(0) != []:
        print("[FAIL ch03] countdown_list() fail hua. Hint: range(start, 0, -1) aur start <= 0 check lagao!")
        return False
    print("[PASS ch03] Loop Striker! Chapter 3 Mission 100% pass (+100 Lab XP).")
    return True


def check_ch04() -> bool:
    mod = load_module("ch04_mission.py")
    if mod.collatz(3) != 10 or mod.collatz(10) != 5 or mod.collatz(1) != 4:
        print("[FAIL ch04] collatz() fail hua. Hint: even -> n // 2, odd -> 3 * n + 1.")
        return False
    if mod.safe_divide(10, 2) != 5.0:
        print("[FAIL ch04] safe_divide(10, 2) should return 5.0.")
        return False
    if mod.safe_divide(10, 0) != "Zero se divide nahi ho sakta":
        print("[FAIL ch04] safe_divide(10, 0) should return 'Zero se divide nahi ho sakta'.")
        return False
    if mod.safe_divide("10", 2) != "Invalid input":
        print("[FAIL ch04] safe_divide('10', 2) should catch TypeError and return 'Invalid input'.")
        return False
    print("[PASS ch04] Function Architect! Chapter 4 Mission 100% pass (+100 Lab XP).")
    return True


def check_ch05() -> bool:
    mod = load_module("ch05_mission.py")
    if not mod.coin_toss_result(1, "heads") or not mod.coin_toss_result(0, "Tails"):
        print("[FAIL ch05] coin_toss_result() fail hua. Hint: 0->'tails', 1->'heads' aur .lower() use karo!")
        return False
    if mod.coin_toss_result(1, "tails"):
        print("[FAIL ch05] coin_toss_result(1, 'tails') should be False.")
        return False
    if mod.validated_box("*", 4, 2) != "****":
        print("[FAIL ch05] validated_box('*', 4, 2) should return '****'.")
        return False
    try:
        mod.validated_box("**", 4, 2)
        print("[FAIL ch05] validated_box('**', 4, 2) ko ValueError raise karna chahiye tha!")
        return False
    except ValueError:
        pass
    try:
        mod.validated_box("*", 1, 2)
        print("[FAIL ch05] validated_box('*', 1, 2) ko ValueError raise karna chahiye tha!")
        return False
    except ValueError:
        pass
    print("[PASS ch05] Bug Slayer! Chapter 5 Mission 100% pass (+100 Lab XP).")
    return True


CHECKS = {
    "ch01": check_ch01,
    "ch02": check_ch02,
    "ch03": check_ch03,
    "ch04": check_ch04,
    "ch05": check_ch05,
}


def main() -> int:
    if len(sys.argv) < 2:
        print("Usage: python check.py <ch01|ch02|ch03|ch04|ch05|all>")
        return 1
    target = sys.argv[1].lower()
    if target == "all":
        ok = all(fn() for fn in CHECKS.values())
        return 0 if ok else 1
    if target not in CHECKS:
        print(f"Unknown chapter '{target}'. Options: {', '.join(CHECKS)}, all")
        return 1
    return 0 if CHECKS[target]() else 1


if __name__ == "__main__":
    raise SystemExit(main())
