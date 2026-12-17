---
slug: "loot"
title: "Loot — macOS Preset & 3D LUT App"
category: "macOS App / CLI"
featured: true
order: 2
summary: "App nativa de macOS y CLI en Go sin dependencias externas para organizar, previsualizar en GPU y aplicar presets .xmp de Lightroom y LUTs 3D .cube en fotos o carpetas completas."
stack: ["Swift", "SwiftUI", "CoreImage", "Go"]
repoUrl: "https://github.com/urzuaf/loot"
image: "/loot.gif"
---

**Loot** es una herramienta ligera y enfocada pensada para un flujo directo: arrastrar una foto, recorrer presets `.xmp` de Adobe Lightroom y LUTs 3D `.cube` con el teclado, ajustar la intensidad y exportar a resolución completa sin tener que abrir un editor pesado.

### Arquitectura sin dependencias

El proyecto se divide en dos piezas compactas con **cero dependencias externas**:

- **`loot` (Go 1.22+)**: parsea archivos `.xmp` y `.cube`, compila presets de Lightroom en LUTs 3D de 33×33×33 (balance de blancos, tono, curvas paramétricas y RGB, HSL de 8 bandas, color grading y calibración de cámara), cachea archivos `.cube` y `.rgba32f` en `~/.loot/cache/` y ejecuta exportaciones por lote en paralelo.
- **`Loot.app` (Swift 6 + SwiftUI + CoreImage)**: interfaz nativa para macOS 14+ (~5 MB con `loot` embebido) que aplica las LUTs `.rgba32f` cacheadas directamente en la GPU mediante `CIColorCube`.

### Características principales

- **Flujo rápido por teclado**: cambia de preset con `↑`/`↓`, mantén `Space` para ver el original, activa comparación lado a lado (`⌘\`) y organiza tu librería en carpetas y favoritos.
- **Exportación a resolución nativa**: exporta en JPEG, PNG o HEIC conservando metadatos EXIF, tanto para una foto individual como para carpetas completas en lote.
- **CLI independiente (`loot`)**: sincroniza `~/.loot/presets/`, convierte archivos `.xmp` a `.cube` o `.rgba32f` y procesa directorios recursivamente desde la terminal.
