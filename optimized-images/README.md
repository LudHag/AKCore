# Oversized CMS images

Found by crawling all public pages in the sitemap on 2026-12-23. "Shown at" is the largest size seen at 1366 px and 412 px wide viewports.

Listed by how much is saved.

| Page | Current file | Size | Dimensions | Shown at | Replacement (this folder) | New size | Dimensions |
|---|---|---|---|---|---|---|---|
| `/om-oss` (header) | `aktyskland.jpg` | 402 KB | 1920x475 | 1080x200 | `aktyskland-small.jpg` | 88 KB | 1280x317 |
| `/om-oss` (side image) | `Styrelsen2026.jpg` | 267 KB | 2048x1536 | 340x255 | `Styrelsen2026-small.jpg` | 50 KB | 680x510 |
| `/` (sponsor logo) | `sv1_vit_staende.png` | 89 KB | 2362x2362 | 160x160 | `sv1_vit_staende-small.png` | 12 KB | 320x320 |
| `/` (side image) | `Orkesterbild-min.jpg` | 121 KB | 500x333 | 340x226 | `Orkesterbild-small.jpg` | 47 KB | 500x333 |
| `/en-information` (header) | `akavlång.jpg` | 122 KB | 1156x311 | 1080x200 | `akavlang-small.jpg` | 53 KB | 1156x311 |
| `/smakprov` | `SjuSortersDisko.png` | 119 KB | 1496x1483 | 220x220 | `SjuSortersDisko-small.jpg` | 50 KB | 440x436 |
| `/hire` (first puff) | `Banjo solo 2.jpg` | 145 KB | 768x885 | 340x220 | `Banjo-solo-2-small.jpg` | 89 KB | 680x784 |

The most important one is the `/om-oss` header, since it is that page's LCP element. The `/en-information` header is the LCP element there too.

`Kortege 2.jpg` (60 KB) and `afny.png` (10 KB) are fine as they are.

## Uploading

1. Upload the files in the media library. Keep the new names: the CMS rejects a filename that already exists, and the CDN caches old files for 30 days.
2. Select the new image in the page editor for each page above.
3. For the sponsor logo, keep the width and height at 160 in the text editor.

## For future uploads

- Header images: at most 1280 px wide.
- Side images and puffs: at most 680 px wide.
- Save photos as JPG at quality 75-80. The CMS does not accept WebP.
