#!/usr/bin/env bash
# Verificación de entorno para Fooder (Next.js 15 + TS + Vitest).
# Contrato: si algo esencial falla, salir ≠ 0. El agente NO trabaja si esto falla.
# Código 10 = proyecto aún no scaffolded (solo se permite bootstrap-scaffold).
set -uo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT" || exit 1
fail=0
note() { printf "  %s\n" "$1"; }
ok()   { printf "✅ %s\n" "$1"; }
bad()  { printf "❌ %s\n" "$1"; fail=1; }

echo "── Fooder · init.sh ──────────────────────────────"

# 1. Toolchain base (hard-fail siempre)
if command -v node >/dev/null; then
  NODE_MAJOR="$(node -p 'process.versions.node.split(".")[0]')"
  [ "$NODE_MAJOR" -ge 20 ] && ok "node $(node -v)" || bad "node >= 20 requerido (tenés $(node -v))"
else bad "node no encontrado"; fi
command -v pnpm >/dev/null && ok "pnpm $(pnpm -v)" || bad "pnpm no encontrado (corepack enable)"

# 2. ¿Proyecto inicializado? Si no, salida especial 10 (solo bootstrap permitido).
if [ ! -f package.json ]; then
  echo "──────────────────────────────────────────────────"
  echo "ℹ️  PROYECTO NO INICIALIZADO (sin package.json)."
  echo "    Única tarea permitida: bootstrap-scaffold."
  exit 10
fi
ok "package.json presente"

# 3. Dependencias instaladas
[ -d node_modules ] && ok "node_modules presente" \
  || bad "deps no instaladas → corré: pnpm install --frozen-lockfile"

# 4. Archivos clave del producto
[ -d lib/reg-engine ] && ok "lib/reg-engine/ presente" || note "⚠ lib/reg-engine/ aún no existe"
[ -f .env.local ]     && ok ".env.local presente"      || note "⚠ .env.local ausente"
grep -q "ANTHROPIC_API_KEY" .env.local 2>/dev/null \
  && ok "ANTHROPIC_API_KEY configurada" \
  || note "⚠ ANTHROPIC_API_KEY ausente — las features AI no correrán"

# 5. TypeScript compila (strict)
if [ -f tsconfig.json ]; then
  pnpm exec tsc --noEmit >/tmp/fooder_tsc.log 2>&1 \
    && ok "tsc --noEmit limpio" \
    || { bad "tsc falla — ver /tmp/fooder_tsc.log"; tail -n 5 /tmp/fooder_tsc.log; }
fi

# 6. Suite de tests — el reg-engine determinístico es bloqueante
if [ -f package.json ] && grep -q '"test"' package.json; then
  pnpm test --run >/tmp/fooder_test.log 2>&1 \
    && ok "vitest pasa" \
    || { bad "tests fallan — ver /tmp/fooder_test.log"; tail -n 8 /tmp/fooder_test.log; }
fi

echo "──────────────────────────────────────────────────"
[ "$fail" -eq 0 ] && { echo "✅ Entorno OK — se puede trabajar."; exit 0; } \
                  || { echo "❌ Entorno con fallas — DETENERSE."; exit 1; }
