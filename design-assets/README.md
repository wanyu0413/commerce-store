# Design assets

Source files kept for reprocessing — not served by the app (unlike `public/`).

- `brown-stand-dachshund.gif` — animated from `brown-stand-dachshund.jpg`
  (tail wags, pupil side-eyes; 60 frames × 30ms). Source for the full-colour
  dog on the "Add to cart" and "Proceed to Checkout" buttons:
  `public/brown-stand-dachshund-still.webp` (static, first frame) and
  `public/brown-stand-dachshund.webp` (animated, all frames). Regenerate both
  whenever this file changes.
- `tail_faster.gif` — previous wagging-dachshund animation (no longer used).
  Its masks were `public/tail_faster-mask-still.webp` and
  `public/tail_faster-mask.webp`. Regenerate both
  whenever this file changes.
