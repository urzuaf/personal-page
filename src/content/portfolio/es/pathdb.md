---
slug: "pathdb"
title: "PathDB Secondary Storage & Benchmark"
category: "Storage Engine"
featured: true
order: 4
summary: "Backend de almacenamiento en disco sobre RocksDB para PathDB (motor de grafos RPQ), validado mediante un benchmark de 5 motores hasta 170M de aristas y 27M de nodos (LDBC SNB SF10)."
stack: ["Java", "RocksDB", "PostgreSQL", "Neo4j", "Python"]
repoUrl: "https://github.com/dbgutalca/graph-storage"
demoUrl: "https://urzuaf.github.io/graph-storage-docs/"
---

Extensión de **PathDB** —un motor de bases de datos de grafos en memoria orientado a *Regular Path Queries* (RPQs)— hacia almacenamiento secundario en disco (HDD/SSD), junto con el estudio experimental que justificó la elección del motor subyacente.

### 1. Evaluación experimental de 5 motores (`Evaluation1`)

Como material suplementario del artículo *"Performance Evaluation of Secondary-Memory Storage Methods for Property Graphs"*, se implementaron y compararon **5 backends en disco** sobre grafos generados con **LDBC SNB** (factores de escala `0.1` hasta `10`, alcanzando **27M de nodos y 170M de aristas**):

- **RocksDB**: clave-valor embebido con serialización binaria manual (`ByteBuffer`) e índices por prefijo.
- **Sparksee**: base de datos de grafos nativa embebida con OIDs e índices bitmap.
- **MapDB**: colecciones persistentes en Java con B-Trees en disco.
- **PostgreSQL**: esquema relacional Entity-Attribute-Value (EAV).
- **Neo4j**: motor nativo cliente-servidor consultado vía Cypher.

En todas las escalas evaluadas, **RocksDB** obtuvo el mejor balance general (menor latencia de consulta, ingesta más rápida y menor uso en disco), siendo seleccionado como backend para PathDB.

### 2. Librería `graph-storage` e integración en `pathdb-server`

- **Column Families especializadas en RocksDB** y **caché híbrida** para reducir latencia en accesos frecuentes y mantener bajo consumo de RAM.
- **Ingesta masiva (Bulk Load)** optimizada para archivos `.pgdf` e **iteración perezosa (`AutoCloseableIterables`)** transmitiendo resultados directo desde disco.
- Diseñada como librería Java independiente (**GraphStorage**) e integrada en la rama `storage` de **pathdb-server**.

### Repositorios y documentación

- [dbgutalca/graph-storage](https://github.com/dbgutalca/graph-storage) — Backend de almacenamiento en disco sobre RocksDB.
- [dbgutalca/pathdb-server (rama `storage`)](https://github.com/dbgutalca/pathdb-server/tree/storage) — Integración de almacenamiento secundario y caché híbrida en PathDB.
- [dbgutalca/Evaluation1](https://github.com/dbgutalca/Evaluation1) — Benchmark reproducible de los 5 motores sobre LDBC SNB.
- [Documentación de GraphStorage](https://urzuaf.github.io/graph-storage-docs/) — Guía completa y referencia de API.
