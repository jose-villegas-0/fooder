# Tarea Activa

- **Task id**: — (workbench-ui cerrada como `done`)
- **execution_mode**: —
- **Estado**: primera versión de la UI completa NACIDA y funcionando.
- **Paso actual**: 7/11 tareas done. tsc limpio, vitest 17/17, `next build` ✓, dev
  server corriendo en http://localhost:3000. API /api/analyze devuelve sellos reales
  + fórmula candidata + caminos (demo).
- **Lo construido (workbench-ui)**: paleta trust-grade (SealResult/InferenceCard/
  ConfidenceChip/ProvenanceTrail/ReformulationPath/ComparisonView), página workbench
  (dock + loop a la vista + steering + modal de alto riesgo), orquestación lib/agent/*,
  API route, sistema de diseño 'dos velocidades' (globals.css).
- **Pendiente (para "luego lo mejoramos")**:
  - AI real con Claude (hoy demo-backed): deformulation-engine, reformulation-paths.
  - label-ocr-ingest (pegar foto de etiqueta) — hoy input manual.
  - output-disclaimer-guard (el InferenceCard ya hornea el disclaimer).
  - umbrales regulatorios reales por norma (hoy provisionales).
- **Última actualización**: 2026-06-04
