# Recuperación de Sesión

> Lo PRIMERO que lee cualquier agente al arrancar. Si está vacío, no hay trabajo
> a medias. Escribilo SIEMPRE antes de un compact o cierre.

- **Task id en curso**: — (ninguna; bootstrap-scaffold cerrada `done`)
- **Estado / paso exacto**: scaffold completo, init.sh código 0, harness operativo.
- **Casilla de tasks.md en la que iba**: 12/12 [x] en bootstrap-scaffold.
- **Archivos tocados (sin commitear / a medias)**: ninguno; working tree limpio.
  Repo bajo git, remoto github.com/jose-villegas-0/fooder, branch main (commit ac1f430).
- **Qué falta para terminar la tarea**: nada — done.
- **Decisiones tomadas que NO están aún en un archivo**: ninguna (todo en specs/history).
- **Próximo paso concreto al retomar**: la UI completa v1 ya está (workbench-ui done).
  Mejoras siguientes: (1) AI real con Claude en lib/agent/orchestrate.ts (hay SEAM
  marcado, reemplazar demoCandidate/demoPaths por tool-use validado con Zod);
  (2) label-ocr-ingest (pegar foto); (3) umbrales regulatorios reales por norma.
  Correr `pnpm dev` → http://localhost:3000. Si se toca AI real, crear .env.local
  con ANTHROPIC_API_KEY.
