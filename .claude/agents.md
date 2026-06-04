# Protocolo de Agentes — Fooder

> **El chat NO es el source of truth. Los archivos sí.**
> Todo estado relevante vive en archivos bajo `.claude/`. Si no está
> escrito en un archivo, no pasó.

Todo agente —leader, spec_author, implementer, reviewer— DEBE leer este
archivo primero, y en este orden, antes de cualquier acción.

## 0. Arranque obligatorio (en orden)
1. Leer `.claude/progress/session_recovery.md`. Si hay trabajo a medias,
   continuar EXACTAMENTE desde ahí. No re-derivar el estado del chat.
2. Leer `.claude/product/north-star.md`. Es la visión de producto; ningún
   diseño puede contradecirla.
3. Ejecutar `bash .claude/init.sh`.
   - Si sale con código ≠ 0 → **DETENERSE** y reportar. No trabajar.
   - Excepción: código 10 ("PROYECTO NO INICIALIZADO") → la ÚNICA tarea
     permitida es `bootstrap-scaffold`.
4. Leer `.claude/progress/current.md` (tarea activa) y
   `.claude/feature_list.json` (estado global).

## 1. Restricción arquitectónica NO NEGOCIABLE del producto
Fooder **augmenta, no decide** (detalle en north-star §3-§6):
- El sistema **propone**; el food scientist **valida**. Nunca la palabra final.
- Toda salida de un LLM se entrega como `Inference<T>` = `{ value,
  confidence, provenance, isFinal: false }`. `isFinal: true` está prohibido.
- El motor regulatorio (`lib/reg-engine/`) es **determinístico**: calcula
  sellos por reglas, NO por LLM. Prohibido importar el cliente AI ahí.
- Toda salida AI se renderiza con un componente de la **paleta trust-grade**
  (`<InferenceCard>`, etc.), nunca como salida libre.
- Strings prohibidos en cualquier salida al usuario: "etiqueta lista",
  "listo para imprimir", "cumple la norma", "aprobado". Usar siempre
  "sugerencia para validar".
Violar esto = construir otro producto. El reviewer lo bloquea.

## 2. Máquina de estados (orden obligatorio)
    pending → proposal_ready → spec_ready → in_progress → done

El recorrido depende de `execution_mode`:
- `"sdd"`      → recorre TODOS los estados, con paradas de aprobación humana.
- `"delegate"` → salta specs: pending → in_progress (subagente, contexto limpio).
- `"inline"`   → salta specs: pending → in_progress (directo, sin subagente).

Las paradas humanas existen SOLO en `sdd` (que son las tareas de alto riesgo
por definición). Coherente con north-star §6: se frena donde hay riesgo, no
en cada paso. Detalle del flujo en `agents/leader.md`. El leader es el único
que cambia estados en `feature_list.json`.

## 3. Routing por execution_mode
- `inline`   — cambio chico, claro, local. Directo. Sin spec, sin subagente.
- `delegate` — toca varios archivos / requiere explorar. Subagente con
               contexto limpio (solo el brief). Sin spec formal.
- `sdd`      — ambiguo, arquitectónico o de riesgo alto. Flujo SDD completo.
Ante la duda, subir de nivel (inline→delegate→sdd). Nunca bajar.

## 4. Persistencia de estado
- Antes de terminar la sesión o ante un compact de contexto, el agente activo
  DEBE escribir `progress/session_recovery.md`.
- El implementer marca tareas completadas en su `tasks.md` a medida que avanza.
- El leader registra cada transición de estado en `progress/history.md`.

## 5. Roles
- `agents/leader.md`      — orquesta, transiciona estados, evalúa workload.
- `agents/spec_author.md` — genera proposal/requirements/design/tasks.
- `agents/implementer.md` — ejecuta tasks.md con contexto mínimo.
- `agents/reviewer.md`    — valida contra spec, tests, trazabilidad e invariantes.
