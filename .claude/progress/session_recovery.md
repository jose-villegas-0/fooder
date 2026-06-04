# Recuperación de Sesión

> Lo PRIMERO que lee cualquier agente al arrancar. Si está vacío, no hay trabajo
> a medias. Escribilo SIEMPRE antes de un compact o cierre.

- **Task id en curso**: — (ninguna; bootstrap-scaffold cerrada `done`)
- **Estado / paso exacto**: scaffold completo, init.sh código 0, harness operativo.
- **Casilla de tasks.md en la que iba**: 12/12 [x] en bootstrap-scaffold.
- **Archivos tocados (sin commitear / a medias)**: ninguno a medias; el repo aún no
  está bajo git (no se inicializó). Considerar `git init` + primer commit del scaffold.
- **Qué falta para terminar la tarea**: nada — done.
- **Decisiones tomadas que NO están aún en un archivo**: ninguna (todo en specs/history).
- **Próximo paso concreto al retomar**: elegir próxima tarea elegible — `inference-type`
  (inline) o `nutrition-schema` (inline). Antes, el usuario debe crear `.env.local`
  desde `.env.local.example` y poner su ANTHROPIC_API_KEY si va a tocar features AI.
