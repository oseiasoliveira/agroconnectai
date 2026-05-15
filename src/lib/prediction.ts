export type PredictionRiskLevel = "LOW" | "MEDIUM" | "HIGH";

export type PredictionInput = {
  currentHours: number;
  usefulLifeHours: number;
  stockQuantity: number;
  minQuantity: number;
  seasonFactor: number;
  historicalDemand?: number;
};

export type PredictionOutput = {
  riskLevel: PredictionRiskLevel;
  predictedDemand: number;
  recommendedPurchase: number;
  explanation: string;
};

export function calcularPrevisaoPeca({
  currentHours,
  usefulLifeHours,
  stockQuantity,
  minQuantity,
  seasonFactor,
  historicalDemand,
}: PredictionInput): PredictionOutput {
  const safeUsefulLife = Math.max(usefulLifeHours, 1);
  const safeSeasonFactor = Math.max(seasonFactor, 0);
  const usageRatio = currentHours / safeUsefulLife;
  const baseDemand = historicalDemand ?? Math.max(1, Math.ceil(usageRatio * 2));
  const predictedDemand = Math.max(1, Math.ceil(baseDemand * safeSeasonFactor));
  const projectedStock = stockQuantity - predictedDemand;
  const shortage = Math.max(0, minQuantity - projectedStock);

  let riskLevel: PredictionRiskLevel = "LOW";

  if (usageRatio >= 0.9 || projectedStock < minQuantity) {
    riskLevel = "HIGH";
  } else if (usageRatio >= 0.75) {
    riskLevel = "MEDIUM";
  }

  const recommendedPurchase = shortage > 0 ? shortage : 0;
  const usagePercent = Math.round(usageRatio * 100);

  const explanation =
    recommendedPurchase > 0
      ? `A peça já atingiu cerca de ${usagePercent}% da vida útil prevista. Com o ritmo da safra, a demanda estimada é de ${predictedDemand} unidade(s), deixando o estoque abaixo do mínimo. Recomenda-se comprar ${recommendedPurchase} unidade(s).`
      : `A peça está com cerca de ${usagePercent}% da vida útil prevista. A demanda estimada para o período é de ${predictedDemand} unidade(s), e o estoque atual ainda cobre o mínimo recomendado.`;

  return {
    riskLevel,
    predictedDemand,
    recommendedPurchase,
    explanation,
  };
}
