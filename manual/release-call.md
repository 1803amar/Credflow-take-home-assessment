# Release call

If these bugs were found the day before release, I would block on:

1. **BUG-06: Finish does nothing (error_user).** The last step of checkout fails silently, so the order is lost after the customer has done everything right. This is direct revenue loss with no workaround.
2. **BUG-08: wrong, changing prices (visual_user).** Showing a price that isn't the real price breaks customer trust and can create legal and refund exposure. Money must be correct on every screen.
3. **BUG-02: Last Name can't be entered (problem_user).** No affected customer can get past step one of checkout, so they can't buy at all.

BUG-04 (some products can't be added to the cart) is a close fourth; I would fix it in the same release if time allows, because it also blocks sales but only for half of the catalogue. Sorting, image and rounding bugs (BUG-01, 03, 05, 07, 09) hurt the experience but don't stop a purchase or charge the wrong amount, so they can ship with a fix scheduled for the next release.
