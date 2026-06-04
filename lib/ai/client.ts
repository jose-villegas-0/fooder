import Anthropic from "@anthropic-ai/sdk";

/**
 * Cliente AI (Anthropic). Único punto de acceso al LLM.
 *
 * REGLA DE ARQUITECTURA (north-star §3): `lib/reg-engine/**` NUNCA debe importar
 * este módulo. El motor regulatorio es determinístico; las inferencias del LLM
 * viven detrás de este wrapper y se envuelven en Inference<T> aguas arriba.
 */
export function getAiClient(): Anthropic {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error(
      "ANTHROPIC_API_KEY ausente. Configurá .env.local (ver .env.local.example).",
    );
  }
  return new Anthropic({ apiKey });
}
