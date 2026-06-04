# Proposal — bootstrap-scaffold

> Fase 1 (proposal). Enfoque general, SIN decisiones técnicas. Requiere aprobación
> humana antes de pasar a requirements + design.

## Problema
El repo está vacío. Ningún agente puede trabajar hasta que exista la estructura
base: `init.sh` devuelve código 10 y bloquea todo salvo esta tarea. Necesitamos un
esqueleto que (a) levante la app, (b) deje los tests corriendo, y (c) —lo más
importante para Fooder— **haga físicamente posible enforcar los invariantes de
confiabilidad desde la primera línea de código de producto**.

## Enfoque
Inicializar el proyecto Next.js + TypeScript con su toolchain de calidad y tests,
y dejar pre-creadas las "costuras" arquitectónicas que el north-star exige, aunque
todavía vacías:
- El motor regulatorio como módulo aislado, con su primer test placeholder, de modo
  que el aislamiento determinístico (no importar el cliente AI) sea verificable ya.
- El lugar donde vivirá el tipo `Inference<T>` y la paleta trust-grade, para que
  toda salida AI futura tenga un único hogar.
- El runner de tests cableado a `init.sh`, para que el contrato "no se trabaja si
  los tests fallan" sea real desde el día uno.
El resultado: `init.sh` pasa a salir con código 0 y el harness queda operativo para
las tareas siguientes.

## Por qué
- **Aislar el reg-engine desde el inicio** evita el peor escenario: que la lógica de
  sellos se contamine con llamadas a LLM más adelante, cuando ya sea caro separarlas.
  El determinismo es el corazón del foso; se protege con estructura, no con disciplina.
- **Reservar el hogar de `Inference<T>` y la paleta** hace que el camino de menor
  resistencia para cualquier salida AI sea el camino seguro (envuelta + render
  trust-grade), no la salida libre.
- **Cablear tests a `init.sh` ya** convierte los invariantes en algo que falla en CI,
  no en algo que se recuerda en code review.
Elegimos scaffold mínimo pero con costuras correctas, en vez de "instalar todo y
ordenar después": en un dominio de recall, la arquitectura de confiabilidad no se
retrofitea barato.

## Fuera de alcance
- NO implementa el reg-engine, ni OCR, ni deformulación, ni la paleta (son tareas
  propias). Solo crea sus carpetas/placeholders.
- NO define el schema de base de datos ni corre migraciones (Drizzle queda instalado
  y configurado, sin tablas de negocio).
- NO incluye autenticación, deploy, ni CI remoto (tareas futuras).
- NO toma decisiones de diseño visual del producto.

## Riesgo de confiabilidad
Esta tarea no produce salidas AI, así que no hay riesgo directo de "palabra final".
Su riesgo es de **omisión estructural**: si el scaffold no deja las costuras, los
invariantes del north-star (§3-§5) quedan como buenas intenciones en vez de reglas
enforzables. Por eso el éxito de esta tarea se mide en que, al terminar, el `reviewer`
pueda correr —y ver pasar— un test que verifique el aislamiento del reg-engine y la
presencia del hogar de `Inference<T>`, aunque ambos estén casi vacíos.

## Nota de workload (para el Gate del leader)
Estimación: ~600 líneas / ~15 archivos → supera el umbral de review (400L / 5f). Casi
todo es boilerplate generado (config, lockfile, placeholders) de bajo costo de
revisión por línea. En la Fase 2 (design) propondré una de dos: (a) tratarlo como
unidad única argumentando bajo valor de review del boilerplate, o (b) partirlo en
`scaffold-app-shell` + `scaffold-reliability-seams`. Decisión a tomar en el Gate.
