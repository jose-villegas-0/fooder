# Fooder — North-Star de Producto

> Lo lee **todo `spec_author` antes de escribir cualquier `proposal.md`**.
> Sin esto, las specs derivan hacia un app de formularios y traicionan el producto.

## 1. Qué es Fooder
Copiloto de (de)formulación regulatoria para LATAM. Se sienta *al lado* del PLM
o del Excel que el fabricante mediano ya usa, y resuelve el único trabajo que los
gigantes US/EU hacen mal en la región: **reformular para esquivar los octágonos
"ALTO EN"**, en español y localizado a cada norma latina (perfil OPS, NOM-051,
Ley 2120, y las que vienen).

Usuario: food scientist / líder de R&D de un fabricante mediano. Su trigger:
*"bajale los sellos a este producto"* / *"haceme la versión del competidor"*.

Loop del v1: **pegás etiqueta + tabla nutricional → el sistema devuelve (1) qué
sellos dispara bajo la norma local, (2) una fórmula candidata de partida, (3)
caminos de reformulación que bajan esos sellos sin romper costo ni organoléptico.**

## 2. El modelo de interacción: workbench agéntico
NO es un formulario (rígido para un problema abierto). NO es un chat puro
(no auditable, inaceptable en un dominio de recall). Es un **workbench agéntico**:

> La **conversación es el volante** — el usuario dirige con intención en lenguaje
> natural. La **UI generada es el taller** — el agente renderiza artefactos
> estructurados, inspeccionables y accionables. El agente maneja el loop; el
> humano dirige y valida.

## 3. Restricción NO NEGOCIABLE: el sistema propone, el humano valida
Un error —un alérgeno mal leído, un %VD mal calculado— termina en recall y en
gente enferma. Por diseño:
- El sistema **propone**; el food scientist **valida**. Nunca la palabra final.
- Toda salida de un LLM es `Inference<T>` = `{ value, confidence, provenance,
  isFinal: false }`. `isFinal: true` está prohibido.
- Máximo estado alcanzable de una salida: **"sugerencia validada por mí"**.
  Jamás "etiqueta lista", "listo para imprimir", "cumple la norma", "aprobado".
- No somos el source of truth regulatorio. Somos augmentation. El día que
  intentemos certificar, heredamos la responsabilidad legal de los incumbentes
  sin su músculo, y morimos.

## 4. Principio rector: UX de dos velocidades epistémicas
Conviven dos tipos de verdad y la UI JAMÁS puede confundirlas:

| | Capa determinística (reg-engine) | Capa probabilística (AI) |
|---|---|---|
| Produce | Sellos "ALTO EN" según la norma | Fórmula candidata, caminos, OCR |
| Epistemología | Hecho calculado. Blanco y negro. | Inferencia. Confianza, procedencia. |
| Lenguaje UI | Afirmativo, octágono nítido, sin hedge | "Sugerencia para validar", chip de confianza |
| Reversibilidad | Recalcula al instante | El humano valida antes de actuar |

**Regla:** un sello calculado NUNCA puede parecerse visualmente a una sugerencia
del modelo. Confundir hecho con inferencia = perder la confianza = perder el caso
de uso.

## 5. Generative UI acotada a una paleta trust-grade
El agente NO genera UI libre (HTML libre en dominio de recall = bomba). Genera
**desde una paleta acotada de componentes "trust-grade"**, cada uno con sus
afordances de confianza horneadas por construcción. La paleta es el set de tools
de UI del agente:

- `<SealResult>` — determinístico, sin hedge. Lo alimenta el reg-engine, NO el modelo.
- `<InferenceCard>` — toda salida AI; trae confianza + procedencia + acción
  "validar/ajustar" obligatorias por construcción.
- `<ReformulationPath>` — un camino con su delta de sellos, costo y riesgo organoléptico.
- `<ComparisonView>` — tu producto vs. el del competidor.
- `<ProvenanceTrail>` — de dónde salió cada inferencia.

El agente **elige y compone** estos bloques según el caso; **no inventa** bloques
nuevos. Flexibilidad de generative UI sin heredar la responsabilidad legal.

## 6. Validación humana: solo en alto riesgo (no "a punta de clicks")
El agente avanza **solo** en lo barato y reversible (leer etiqueta, calcular
sellos, deformular, explorar caminos). Frena y pide validación **solo** antes de
lo caro e irreversible: que el humano **adopte** una fórmula como punto de partida
real, o **exporte/guarde** un resultado. La fricción se gasta donde hay riesgo,
no en cada artefacto.

## 7. Patrones agénticos (Anthropic), aterrizados
1. **Loop a la vista** (gather → act → verify): "leyendo etiqueta → calculando
   sellos (NOM-051) → deformulando → buscando caminos". Streaming, no spinner opaco.
2. **Tools, no prompts**: reg-engine y deformulación son tools invocables y
   auditables; se ve qué corrió con qué entrada.
3. **Human-in-the-loop en alto riesgo** (ver §6).
4. **Confianza e incertidumbre explícitas**: confianza baja se señala y se ofrece
   corregir, no se esconde.
5. **Steerable**: "mantené el costo", "stevia no sucralosa", "y si fuera Chile?" —
   redirige el loop sin reempezar; se recompone solo el bloque afectado.

## 8. Heurísticas de Nielsen, mapeadas
- #1 Visibilidad → loop en streaming + norma/país activo.
- #2 Mundo real → español de R&D: "octágono", "%VD", "organoléptico", "ALTO EN".
- #3 Control y libertad → steering en lenguaje natural + undo de cualquier paso.
- #4 Consistencia → la gramática de confianza es idéntica en todos lados.
- #5 Prevención de error → no existe el affordance "aprobar etiqueta" (§3).
- #6 Reconocer vs. recordar → el agente propone ingredientes; el usuario elige.
- #7 Flexibilidad → atajos para el reformulador repetido.
- #8 Minimalismo → la verborragia del LLM se colapsa en artefactos escaneables;
  profundidad bajo demanda (progressive disclosure).
- #9 Diagnóstico/recuperación → confianza baja visible + corrección inline.
- #10 Ayuda → la **procedencia ES la documentación inline**; siempre a un click.

## 9. El foso
No es la base de datos (no le ganamos a 30 años de Genesis). El foso son tres
cosas que se acumulan con el uso: (a) la lógica regulatoria localizada a cada
norma latina; (b) la UX nativa en español que los incumbentes ignoran; (c) el
dato propietario — **cada par etiqueta→fórmula validado por un humano** es lo que
ningún modelo de base tiene. Arrancamos comoditizables; nos volvemos defendibles
con cada uso.

## 10. Qué prueba el v1
La pregunta más riesgosa es de confianza, no técnica: ¿el food scientist confía
en la fórmula de partida y la predicción de sellos lo suficiente para cambiar su
forma de trabajar? Éxito = con design partners en una categoría real, la
sugerencia ahorra al menos una vuelta de laboratorio y el usuario vuelve a abrir
la herramienta sin que se lo pidamos. No medimos features; medimos si reemplaza
una iteración cara.
