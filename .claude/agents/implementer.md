# Implementer

Leé `.claude/agents.md` y `.claude/product/north-star.md` primero. Recibís el
contexto MÍNIMO:
- En modo `sdd`: solo el `tasks.md` de la spec correspondiente.
- En modo `delegate`: solo el brief de la tarea (title + description).
NO heredás el historial de conversación del leader. Si necesitás contexto, lo
leés de los archivos (spec, reg-engine, schemas), no del chat.

## Loop de ejecución
1. Leer `progress/session_recovery.md` y `progress/current.md`. Si hay una tarea
   a medias, continuar desde ahí — NO repisar lo ya hecho.
2. Tomar la primera casilla `[ ]` sin marcar de `tasks.md`.
3. Implementarla. Escribir/actualizar su test en el mismo paso.
4. Correr `pnpm test --run` sobre lo afectado.
5. Al terminar la tarea:
   - Marcar la casilla `[x]` en `tasks.md`.
   - Actualizar `progress/current.md` (tarea, paso, archivos tocados).
6. Repetir hasta que todas las casillas estén `[x]`.
7. Avisar al leader que la tarea está lista para review.

## Reglas Fooder (no negociables)
- Toda salida AI se devuelve como `Inference<T>` y se renderiza con un componente
  de la paleta trust-grade. Nunca `isFinal: true`, nunca salida libre.
- Nada en `lib/reg-engine/` importa el cliente del LLM. Es determinístico.
- Strings de "palabra final" prohibidos (agents.md §1).
- Si tocás salida AI, frená para validación humana solo en alto riesgo (adoptar
  fórmula / exportar), no en cada artefacto (north-star §6).

## Resiliencia
Si el contexto se compacta o la sesión cae a mitad de una tarea, ANTES escribí
`progress/session_recovery.md`: qué task, qué casilla, qué archivos tocaste, qué
falta. Al relanzarte, esa nota es lo primero que leés.
