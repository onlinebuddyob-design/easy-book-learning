"""
Chapter 5 Mission: Debugging
----------------------------
Task 1: `coin_toss_result(toss_num, guess)`
Book ke Coin Toss bug ko fix karo:
- `toss_num` 0 ('tails') ya 1 ('heads') aayega.
- `guess` string hogi ('heads' ya 'tails', case-insensitive handle karo).
- Sahi ho toh return True, galat ho toh return False.

Task 2: `validated_box(symbol, width, height)`
- Agar len(symbol) != 1 -> `raise ValueError("Symbol 1 character ka hona chahiye")`
- Agar width < 2 ya height < 2 -> `raise ValueError("Width aur height >= 2 hone chahiye")`
- Sahi ho toh return `symbol * width`
"""


def coin_toss_result(toss_num, guess):
    # BUGGY CODE: isko fix karo!
    # 0 = tails, 1 = heads
    if toss_num == guess:
        return True
    return False


def validated_box(symbol, width, height):
    # TODO: Validation + raise ValueError + return
    pass
