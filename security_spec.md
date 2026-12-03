# Security Specification: Count of Views

## 1. Data Invariants
- `/viewStats/{contentId}` represents the cumulative watch count for a single movie or series.
  - `contentId` must match `{contentId}` and conform to `^[a-zA-Z0-9_\-]+$` (1..128 chars).
  - `contentType` must be `'movie'` or `'series'` and is immutable after creation.
  - `views` must start at `1` on creation and can only increment by exactly `+1` on update.
  - `createdAt` is immutable (`== request.time` on create, unchanged on update); `updatedAt` must equal `request.time`.
  - Deletes and arbitrary list scraping are forbidden.
- `/episodeViewStats/{episodeDocId}` represents the cumulative watch count for a single episode.
  - `episodeDocId` must equal `seriesId + '_s' + string(seasonNumber) + '_e' + string(episodeNumber)` and conform to `^[a-zA-Z0-9_\-]+$` (1..128 chars).
  - `seasonNumber` must be an integer `1..100`, `episodeNumber` must be an integer `1..1000`.
  - `views` must start at `1` on creation and can only increment by exactly `+1` on update.
  - `seriesId`, `seasonNumber`, `episodeNumber`, and `createdAt` are immutable after creation.
  - List queries are bounded (`limit <= 500`) and require valid `seriesId`.

## 2. Adversarial Payloads ("Dirty Dozen")
1. Create `/viewStats/test-movie` with `views: 9999` (initial count spoofing) -> DENIED
2. Create `/viewStats/test-movie` with extra shadow field `isFeatured: true` -> DENIED
3. Create `/viewStats/test-movie` with mismatched `contentId: "other-movie"` -> DENIED
4. Create `/viewStats/test-movie` with invalid `contentType: "channel"` -> DENIED
5. Create `/viewStats/bad$id` with invalid characters in document ID -> DENIED
6. Create `/viewStats/test-movie` with spoofed client timestamp `createdAt` != `request.time` -> DENIED
7. Update `/viewStats/test-movie` to increment `views` by `+50` -> DENIED
8. Update `/viewStats/test-movie` to decrement `views` (`views - 1`) -> DENIED
9. Update `/viewStats/test-movie` modifying immutable `contentType` -> DENIED
10. Delete `/viewStats/test-movie` -> DENIED
11. Create `/episodeViewStats/wrong-doc-id` where ID != `seriesId + '_s1_e1'` -> DENIED
12. Unbounded list query on `/viewStats` or `/episodeViewStats` with `limit > 500` -> DENIED
