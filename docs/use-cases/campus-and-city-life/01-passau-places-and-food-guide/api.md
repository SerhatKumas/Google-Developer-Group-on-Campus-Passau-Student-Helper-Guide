# API and integration contracts

- `GET /api/places?locale=&category=&priceTier=` (public): returns approved organic `place` records.
- `GET /api/sponsored-places?locale=&category=` (public): returns approved `sponsored-place` records active at the current UTC timestamp, including `disclosure`, `sponsor`, and `terms`.
- `POST /api/admin/places/:slug/approve` (`guide-reviewer`): approves exact revision of an organic `place`.
- `POST /api/admin/sponsored-places/:slug/approve` (`partnership-reviewer`): approves exact revision of a `sponsored-place` with valid visibility window and bilingual disclosure.
