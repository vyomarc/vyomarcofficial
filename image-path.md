# Image Path Registry (Products & HORIZON)

Central registry of every image reference used across `products/` and all 12 `horizon/` pages, verified against disk.

## 1. Products Hub (`products/`)

| Filename | Exact Path (Relative & Public URL) | Used On (Page / Tag) | Alt / Role | Status |
|:--|:--|:--|:--|:--|
| `vyomarc-logo.webp` | `../images/vyomarc-logo.webp` (`https://vyomarctech.com/images/vyomarc-logo.webp`) | `products/index.html` (`<img>`) | VYOMARC Logo - Enterprise Software Company | Exists (5.4 KB) |
| `og-image.webp` | `https://vyomarctech.com/images/og-image.webp` | `products/index.html` (`og:image`, `twitter:image`) | Social sharing preview image | Exists (25.5 KB) |
| `favicon.ico` | `/images/icons/favicon.ico` (`https://vyomarctech.com/images/icons/favicon.ico`) | `products/index.html` (`<link rel="icon">`) | Site favicon | Exists (15.0 KB) |
| `favicon-32x32.png` | `/images/icons/favicon-32x32.png` (`https://vyomarctech.com/images/icons/favicon-32x32.png`) | `products/index.html` (`<link rel="icon">`) | 32x32 PNG favicon | Exists (1.4 KB) |
| `favicon-16x16.png` | `/images/icons/favicon-16x16.png` (`https://vyomarctech.com/images/icons/favicon-16x16.png`) | `products/index.html` (`<link rel="icon">`) | 16x16 PNG favicon | Exists (0.6 KB) |
| `apple-touch-icon.png` | `/images/icons/apple-touch-icon.png` (`https://vyomarctech.com/images/icons/apple-touch-icon.png`) | `products/index.html` (`<link rel="apple-touch-icon">`) | Apple touch icon (180x180) | Exists (17.7 KB) |

## 2. HORIZON (`horizon/`)

All 8 files in `horizon/images/` are present on disk with exact lowercase filenames and `.webp` extensions. `horizon/css/horizon.css` and `horizon/css/docs.css` contain zero `url(...)` image references.

| Filename | Exact Path (Relative & Public URL) | Used On (Page / Tag) | Alt / Role | Status |
|:--|:--|:--|:--|:--|
| `horizon-dashboard.webp` | `images/horizon-dashboard.webp` (`https://vyomarctech.com/horizon/images/horizon-dashboard.webp`) | `horizon/index.html` (`<img>` hero preview & showcase) | HORIZON desktop school management main dashboard overview | Exists (74.0 KB) |
| `horizon-fee-receipt.webp` | `images/horizon-fee-receipt.webp`, `../images/horizon-fee-receipt.webp` (`https://vyomarctech.com/horizon/images/horizon-fee-receipt.webp`) | `horizon/index.html`, `horizon/docs/user-guide.html` (`<img>`) | HORIZON fee collection and printable receipt screen | Exists (46.2 KB) |
| `horizon-student-list.webp` | `images/horizon-student-list.webp`, `../images/horizon-student-list.webp` (`https://vyomarctech.com/horizon/images/horizon-student-list.webp`) | `horizon/index.html`, `horizon/docs/user-guide.html` (`<img>`) | HORIZON student directory and list management screen | Exists (42.6 KB) |
| `horizon-excel-export.webp` | `images/horizon-excel-export.webp`, `../images/horizon-excel-export.webp` (`https://vyomarctech.com/horizon/images/horizon-excel-export.webp`) | `horizon/index.html`, `horizon/docs/user-guide.html` (`<img>`) | HORIZON reports and Excel export screen | Exists (35.5 KB) |
| `horizon-activation.webp` | `../images/horizon-activation.webp` (`https://vyomarctech.com/horizon/images/horizon-activation.webp`) | `horizon/docs/user-guide.html` (`<img>`) | HORIZON Machine ID and license activation screen | Exists (22.6 KB) |
| `horizon-certificates.webp` | `../images/horizon-certificates.webp` (`https://vyomarctech.com/horizon/images/horizon-certificates.webp`) | `horizon/docs/user-guide.html` (`<img>`) | HORIZON certificates generator screen | Exists (30.4 KB) |
| `horizon-exams-attendance.webp` | `../images/horizon-exams-attendance.webp` (`https://vyomarctech.com/horizon/images/horizon-exams-attendance.webp`) | `horizon/docs/user-guide.html` (`<img>`) | HORIZON exams and attendance management screen | Exists (48.2 KB) |
| `horizon-og-preview.webp` | `https://vyomarctech.com/horizon/images/horizon-og-preview.webp` | All 12 `horizon/` HTML pages (`og:image`, `twitter:image`) | HORIZON social sharing preview (1200x630) | Exists (29.2 KB) |
| `favicon.ico` | `/images/icons/favicon.ico` (`https://vyomarctech.com/images/icons/favicon.ico`) | All 12 `horizon/` HTML pages (`<link rel="icon">`) | Site favicon | Exists (15.0 KB) |
| `favicon-32x32.png` | `/images/icons/favicon-32x32.png` (`https://vyomarctech.com/images/icons/favicon-32x32.png`) | All 12 `horizon/` HTML pages (`<link rel="icon">`) | 32x32 PNG favicon | Exists (1.4 KB) |
| `favicon-16x16.png` | `/images/icons/favicon-16x16.png` (`https://vyomarctech.com/images/icons/favicon-16x16.png`) | All 12 `horizon/` HTML pages (`<link rel="icon">`) | 16x16 PNG favicon | Exists (0.6 KB) |
| `apple-touch-icon.png` | `/images/icons/apple-touch-icon.png` (`https://vyomarctech.com/images/icons/apple-touch-icon.png`) | All 12 `horizon/` HTML pages (`<link rel="apple-touch-icon">`) | Apple touch icon (180x180) | Exists (17.7 KB) |

## 3. WebP Export Reminder

- Use lowercase filenames only with hyphens instead of spaces (matching the exact filenames above).
- Export product screenshots in landscape 16:9 or 16:10 aspect ratio (recommended 1600px wide) and `horizon-og-preview.webp` at 1200x630.
- Compress cleanly to WebP (target 80 to 85 quality) before uploading into `horizon/images/`.

## 4. Summary & Action Needed

- **Total Unique Referenced Files:** 14 (6 in `products/` + shared icons, 8 in `horizon/images/`)
- **Exists:** 14 | **Missing:** 0 | **Case/Extension Mismatches:** 0 | **Unreferenced:** 0 | **Oversized (>300 KB):** 0
- **Action Needed:** None. All referenced images exist on disk with exact lowercase filenames, `.webp` extensions, and web-optimized file sizes.
