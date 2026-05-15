import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export type SystemEventType =
  | "MACHINE_CREATED"
  | "HOURS_UPDATED"
  | "MAINTENANCE_CREATED"
  | "PREDICTION_GENERATED"
  | "ALERT_CREATED"
  | "QUOTE_REQUEST_CREATED"
  | "AI_QUESTION_ASKED";

export async function createSystemEvent(
  eventType: SystemEventType,
  payload: Prisma.InputJsonValue,
) {
  try {
    await prisma.systemEvent.create({
      data: {
        eventType,
        payload,
      },
    });
  } catch (error) {
    console.error("Falha ao salvar evento interno", {
      eventType,
      error,
    });
  }
}
