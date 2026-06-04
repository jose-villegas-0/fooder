# Specs

Una subcarpeta por feature, nombrada con el `id` de la tarea en
`feature_list.json`. Cada feature `execution_mode: "sdd"` contiene:

    specs/<feature-id>/
    ├── proposal.md       # enfoque general (Fase 1) — aprobación humana
    ├── requirements.md   # EARS, cada REQ ↦ un test (Fase 2)
    ├── design.md         # decisiones técnicas (Fase 2)
    └── tasks.md          # tareas atómicas para el implementer (Fase 3)

Las tareas `inline` y `delegate` NO generan specs.
Toda spec se escribe en línea con `.claude/product/north-star.md`.
