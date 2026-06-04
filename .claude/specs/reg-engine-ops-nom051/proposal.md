# Proposal — reg-engine-ops-nom051

> Fase 1 (proposal). Enfoque general, SIN decisiones técnicas. Requiere aprobación
> humana antes de pasar a requirements + design.

## Problema
Todo el producto cuelga de una pregunta factual: **¿qué octágonos "ALTO EN"
dispara este producto bajo la norma de su país?** Hoy el food scientist la
responde a ciegas. Esta es la capa determinística del north-star (§4): un hecho
calculado, no una inferencia del LLM. Si esto está mal, la deformulación y los
caminos de reformulación se construyen sobre arena.

## Enfoque
Una **función pura y determinística** que recibe una `NutritionTable` (ya
normalizada, de la tarea `nutrition-schema`) y una **norma/país**, y devuelve el
conjunto de sellos que el producto dispara, evaluando el perfil de nutrientes de
esa norma.

Cobertura inicial (las tres del título):
- **Perfil OPS/PAHO** — el modelo de referencia regional.
- **NOM-051** (México).
- **Ley 2120** (Colombia).

Cada norma se modela como un conjunto de **umbrales por nutriente** (azúcares,
sodio, grasas saturadas, calorías) con distinción **sólido (por 100 g) vs líquido
(por 100 ml)**, porque los umbrales difieren. El resultado lista, por cada sello:
si se dispara, el nutriente, el valor del producto y el umbral excedido — para que
la UI lo muestre afirmativo y auditable, sin hedge.

## Por qué
- **Determinístico y auditable, nunca LLM**: es el corazón del foso y la mitad
  "hecho" de las dos velocidades epistémicas. Vive en `lib/reg-engine/`, aislado
  del cliente AI (invariante ya enforzado por `architecture.test.ts`).
- **Umbrales como datos, no como código disperso**: las cifras de cada norma viven
  en una tabla de datos revisable con procedencia a la fuente oficial, no
  hardcodeadas en `if`s. Cuando cambie una ley, se toca el dato, no la lógica.
- **Testeo exhaustivo contra casos de referencia**: cada umbral se prueba en sus
  bordes (justo por debajo / justo por encima) con casos tomados de la norma.

## Fuera de alcance
- NO sugiere reformulación ni deformula (son `reformulation-paths` /
  `deformulation-engine`).
- NO lee etiquetas (eso es `label-ocr-ingest`); recibe una `NutritionTable` ya válida.
- NO renderiza UI (eso es `seal-badge-ui` con `<SealResult>`).
- NO cubre todas las normas LATAM en esta tarea: solo OPS, NOM-051 y Ley 2120.
  Argentina/Perú/Chile/Uruguay quedan como tareas futuras con el mismo molde.

## Riesgo de confiabilidad
Paradoja a manejar: esta capa es la **más confiable** del producto (un hecho, se
muestra sin hedge) y por eso mismo la **más peligrosa si los umbrales están mal** —
un sello mal calculado se presenta con toda la autoridad de un octágono. La salida
del reg-engine NO es un `Inference<T>` (no es una inferencia del LLM), así que su
confiabilidad no se apoya en confidence/provenance de runtime, sino en:
1. **Procedencia de los umbrales a la fuente oficial**, documentada en el dato.
2. **Validación humana de las cifras** antes de aprobar el design — yo NO voy a
   inventar los números de cada norma; en la Fase 2 los propondré citando fuente y
   los marcaré como "a confirmar por el responsable regulatorio".
3. **Tests de borde exhaustivos** que el reviewer exige verdes.

## Nota de workload (para el Gate del leader)
Estimación ~450L / ~6f → supera el umbral (400L / 5f). En la Fase 2 propondré
partición posible (p. ej. `reg-engine-core` con la lógica + un dato por norma) o
defenderé la unidad si el grueso es tabla de datos de bajo costo de review.

## Decisión que necesito al aprobar
¿La **fuente de los umbrales** la proveés vos / el responsable regulatorio, o
quénés que yo proponga cifras de referencia públicas (perfil OPS, texto de
NOM-051 y Ley 2120) para que un humano las valide antes de implementar? En un
dominio de recall, esto no lo decide el agente solo.
