---
slug: "clutils"
title: "clutils — Chilean Domain Utilities"
category: "Open Source Library"
featured: true
order: 1
summary: "Librería multi-ecosistema sin dependencias para dominios chilenos (RUT, CLP/UF/UTM/IVA, husos horarios, telefonía SUBTEL y DPA INE) con fuente única de verdad y vectores de prueba compartidos."
stack: ["Go", "TypeScript", "C# / .NET"]
repoUrl: "https://github.com/urzuaf/clutils"
---

**clutils** es una suite de utilidades atómicas y **sin dependencias externas** diseñada para proyectos que operan en o con Chile, evitando reimplementar las mismas validaciones, formatos y catálogos normativos en cada servicio.

### Arquitectura y paridad multi-lenguaje

- **Fuente única de verdad (`data/`)**: catálogos territoriales oficiales (SUBDERE / INE) y reglas de dominio centralizadas en un monorepo.
- **Vectores de prueba compartidos (`specs/tests/`)**: garantizan comportamiento idéntico entre implementaciones en **Go**, **TypeScript** (`@urzuaf/clutils`, ESM/CJS con *subpath exports* para *tree-shaking*) y **C# / .NET** (en desarrollo).
- **Cero dependencias**: pensada para correr en backends, CLIs, navegadores y *edge runtimes* sin arrastrar terceros.

### Dominios cubiertos

- **`rut`**: validación con códigos de error detallados, limpieza, formato, *masking* y generación sintética (personas y empresas).
- **`money`**: formateo y parseo de CLP, UF (convención CMF), UTM, cuadratura de IVA 19% (SII) y conversión de montos a palabras.
- **`date`**: soporte para los 3 husos horarios oficiales de Chile, parseo estricto `DD/MM/YYYY` y formatos locales.
- **`telecom`**: normalización E.164 (`+56...`), clasificación según plan de numeración SUBTEL y números de emergencia.
- **`geo`**: División Político-Administrativa oficial (16 regiones, 56 provincias y 346 comunas con CUT) con búsqueda tolerante a tildes, números romanos y Unicode NFD.
