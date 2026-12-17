---
slug: "loot"
title: "Loot — macOS Preset & 3D LUT App"
category: "macOS App / CLI"
featured: true
order: 2
summary: "Zero-dependency native macOS app and Go CLI for organizing, GPU-previewing, and applying Lightroom .xmp presets and .cube 3D LUTs to single photos or entire folders."
stack: ["Swift", "SwiftUI", "CoreImage", "Go"]
repoUrl: "https://github.com/urzuaf/loot"
image: "/loot.gif"
---

**Loot** is a small, focused tool built for a fast workflow: drop a photo, browse Adobe Lightroom `.xmp` presets and `.cube` 3D LUTs with the keyboard, tweak intensity, and export at full resolution without opening a full photo editor.

### Zero-dependency architecture

Built as two compact components with **zero external dependencies**:

- **`loot` (Go 1.22+)**: parses `.xmp` and `.cube` files, compiles Lightroom presets into 33×33×33 3D LUTs (white balance, tone, parametric and RGB curves, 8-band HSL, color grading, and camera calibration), caches `.cube` and `.rgba32f` files in `~/.loot/cache/`, and runs parallel CLI batch exports.
- **`Loot.app` (Swift 6 + SwiftUI + CoreImage)**: native macOS 14+ app (~5 MB bundle with `loot` embedded) that applies cached `.rgba32f` LUTs on the GPU via `CIColorCube`.

### Highlights

- **Keyboard-first workflow**: browse presets with `↑`/`↓`, hold `Space` to preview the original, toggle side-by-side comparison (`⌘\`), and organize your library with folders and favorites.
- **Full-resolution exports**: exports original photos at native resolution in JPEG, PNG, or HEIC (preserving EXIF metadata), for single photos or full folder batches.
- **Standalone CLI (`loot`)**: syncs `~/.loot/presets/`, converts `.xmp` presets to `.cube` or binary `.rgba32f` LUTs, and batch-processes folders recursively from the terminal.
