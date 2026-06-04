import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { nutritionTableSchema } from "@/lib/nutrition/schema";
import { analyze } from "@/lib/agent/orchestrate";

const requestSchema = z.object({
  table: nutritionTableSchema,
  norm: z.enum(["OPS", "NOM-051", "LEY-2120"]),
  instruction: z.string().optional(),
});

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Datos inválidos", detail: parsed.error.flatten() },
      { status: 422 },
    );
  }

  const { table, norm, instruction } = parsed.data;
  const result = await analyze(table, norm, instruction);
  return NextResponse.json(result);
}
