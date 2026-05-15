import "dotenv/config";
import {
  AlertStatus,
  ComponentSystemType,
  MachineHourSource,
  PrismaClient,
  QuoteRequestStatus,
  RiskLevel,
  UserRole,
} from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required to run the seed.");
}

const adapter = new PrismaMariaDb(databaseUrl);
const prisma = new PrismaClient({ adapter });

const ids = {
  producerUser: "demo-user-producer-joao",
  dealerUser: "demo-user-dealer-nb",
  producer: "demo-producer-joao-batista",
  dealer: "demo-dealer-nb-maquinas",
  region: "demo-region-sudoeste-goiano",
  farm: "demo-farm-santa-helena",
  machine: "demo-machine-claas-lexion-770",
};

const parts = [
  {
    id: "demo-part-filtro-hidraulico",
    name: "Filtro hidráulico",
    code: "FH-LEX-770",
    category: "Filtros",
    compatibleMachine: "CLAAS Lexion 770",
    usefulLifeHours: 250,
    stock: { quantity: 12, minQuantity: 20, price: 480.9 },
    prediction: {
      predictedDemand: 18,
      riskLevel: RiskLevel.HIGH,
      recommendedPurchase: 10,
      explanation:
        "Demanda elevada por proximidade de revisão hidráulica em máquinas da região.",
    },
  },
  {
    id: "demo-part-correia-rotor",
    name: "Correia do rotor",
    code: "CR-LEX-770",
    category: "Transmissão",
    compatibleMachine: "CLAAS Lexion 770",
    usefulLifeHours: 800,
    stock: { quantity: 5, minQuantity: 15, price: 1280 },
    prediction: {
      predictedDemand: 9,
      riskLevel: RiskLevel.HIGH,
      recommendedPurchase: 7,
      explanation:
        "Histórico de desgaste indica aumento de demanda durante a colheita.",
    },
  },
  {
    id: "demo-part-rolamento-elevador",
    name: "Rolamento elevador",
    code: "RE-LEX-770",
    category: "Rolamentos",
    compatibleMachine: "CLAAS Lexion 770",
    usefulLifeHours: 1000,
    stock: { quantity: 9, minQuantity: 10, price: 360.5 },
    prediction: {
      predictedDemand: 6,
      riskLevel: RiskLevel.MEDIUM,
      recommendedPurchase: 4,
      explanation:
        "Demanda moderada com base em falhas anteriores no elevador de grãos.",
    },
  },
  {
    id: "demo-part-filtro-combustivel",
    name: "Filtro combustível",
    code: "FC-LEX-770",
    category: "Filtros",
    compatibleMachine: "CLAAS Lexion 770",
    usefulLifeHours: 300,
    stock: { quantity: 18, minQuantity: 20, price: 220 },
    prediction: {
      predictedDemand: 12,
      riskLevel: RiskLevel.MEDIUM,
      recommendedPurchase: 8,
      explanation:
        "Consumo previsto acompanha aumento de horas trabalhadas na safra.",
    },
  },
  {
    id: "demo-part-kit-revisao",
    name: "Kit revisão",
    code: "KIT-REV-LEX-770",
    category: "Kits",
    compatibleMachine: "CLAAS Lexion 770",
    usefulLifeHours: 500,
    stock: { quantity: 7, minQuantity: 8, price: 2450 },
    prediction: {
      predictedDemand: 5,
      riskLevel: RiskLevel.LOW,
      recommendedPurchase: 3,
      explanation:
        "Reposição preventiva recomendada para cobrir revisões programadas.",
    },
  },
];

async function main() {
  const region = await prisma.region.upsert({
    where: {
      name_state_city: {
        name: "Sudoeste Goiano",
        state: "GO",
        city: "Rio Verde",
      },
    },
    update: {
      agriculturalProfile:
        "Região com forte presença de soja, milho safrinha e operações mecanizadas intensivas.",
    },
    create: {
      id: ids.region,
      name: "Sudoeste Goiano",
      state: "GO",
      city: "Rio Verde",
      agriculturalProfile:
        "Região com forte presença de soja, milho safrinha e operações mecanizadas intensivas.",
    },
  });

  const producerUser = await prisma.user.upsert({
    where: { email: "joao.batista@agroconnect.ai" },
    update: { name: "João Batista", role: UserRole.PRODUCER },
    create: {
      id: ids.producerUser,
      name: "João Batista",
      email: "joao.batista@agroconnect.ai",
      passwordHash: "demo-hash-not-for-production",
      role: UserRole.PRODUCER,
    },
  });

  const dealerUser = await prisma.user.upsert({
    where: { email: "atendimento@nbmaquinas.com.br" },
    update: { name: "NB Máquinas", role: UserRole.DEALER },
    create: {
      id: ids.dealerUser,
      name: "NB Máquinas",
      email: "atendimento@nbmaquinas.com.br",
      passwordHash: "demo-hash-not-for-production",
      role: UserRole.DEALER,
    },
  });

  const producer = await prisma.producer.upsert({
    where: { userId: producerUser.id },
    update: { name: "João Batista", phone: "(64) 99999-1001" },
    create: {
      id: ids.producer,
      userId: producerUser.id,
      name: "João Batista",
      phone: "(64) 99999-1001",
    },
  });

  const dealer = await prisma.dealer.upsert({
    where: { userId: dealerUser.id },
    update: {
      name: "NB Máquinas",
      city: "Goiânia",
      state: "GO",
      email: "atendimento@nbmaquinas.com.br",
      phone: "(62) 3333-2200",
    },
    create: {
      id: ids.dealer,
      userId: dealerUser.id,
      name: "NB Máquinas",
      city: "Goiânia",
      state: "GO",
      email: "atendimento@nbmaquinas.com.br",
      phone: "(62) 3333-2200",
    },
  });

  const farm = await prisma.farm.upsert({
    where: { id: ids.farm },
    update: {
      producerId: producer.id,
      name: "Fazenda Santa Helena",
      city: "Rio Verde",
      state: "GO",
      regionId: region.id,
    },
    create: {
      id: ids.farm,
      producerId: producer.id,
      name: "Fazenda Santa Helena",
      city: "Rio Verde",
      state: "GO",
      regionId: region.id,
    },
  });

  const machine = await prisma.machine.upsert({
    where: { id: ids.machine },
    update: {
      farmId: farm.id,
      brand: "CLAAS",
      model: "Lexion 770",
      year: 2021,
      type: "Colheitadeira",
      currentHours: 1250,
    },
    create: {
      id: ids.machine,
      farmId: farm.id,
      brand: "CLAAS",
      model: "Lexion 770",
      year: 2021,
      type: "Colheitadeira",
      currentHours: 1250,
    },
  });

  for (const part of parts) {
    await prisma.part.upsert({
      where: { code: part.code },
      update: {
        name: part.name,
        category: part.category,
        compatibleMachine: part.compatibleMachine,
        usefulLifeHours: part.usefulLifeHours,
      },
      create: {
        id: part.id,
        name: part.name,
        code: part.code,
        category: part.category,
        compatibleMachine: part.compatibleMachine,
        usefulLifeHours: part.usefulLifeHours,
      },
    });

    await prisma.stock.upsert({
      where: { dealerId_partId: { dealerId: dealer.id, partId: part.id } },
      update: {
        quantity: part.stock.quantity,
        minQuantity: part.stock.minQuantity,
        price: part.stock.price,
      },
      create: {
        id: `demo-stock-${part.id}`,
        dealerId: dealer.id,
        partId: part.id,
        quantity: part.stock.quantity,
        minQuantity: part.stock.minQuantity,
        price: part.stock.price,
      },
    });

    await prisma.prediction.upsert({
      where: { id: `demo-prediction-${part.id}` },
      update: {
        machineId: machine.id,
        partId: part.id,
        predictedDemand: part.prediction.predictedDemand,
        riskLevel: part.prediction.riskLevel,
        recommendedPurchase: part.prediction.recommendedPurchase,
        periodDays: 30,
        explanation: part.prediction.explanation,
      },
      create: {
        id: `demo-prediction-${part.id}`,
        machineId: machine.id,
        partId: part.id,
        predictedDemand: part.prediction.predictedDemand,
        riskLevel: part.prediction.riskLevel,
        recommendedPurchase: part.prediction.recommendedPurchase,
        periodDays: 30,
        explanation: part.prediction.explanation,
      },
    });
  }

  const maintenanceOrders = [
    ["demo-maint-001", parts[0].id, "Troca programada do filtro hidráulico", 1240, "PREVENTIVA"],
    ["demo-maint-002", parts[1].id, "Inspeção e ajuste da correia do rotor", 1250, "PREVENTIVA"],
    ["demo-maint-003", parts[2].id, "Verificação de ruído no rolamento elevador", 1218, "CORRETIVA"],
    ["demo-maint-004", parts[3].id, "Substituição do filtro de combustível", 1190, "PREVENTIVA"],
    ["demo-maint-005", parts[4].id, "Revisão completa de 1250 horas", 1250, "REVISAO"],
  ] as const;

  for (const [id, partId, description, hoursMachine, maintenanceType] of maintenanceOrders) {
    await prisma.maintenanceOrder.upsert({
      where: { id },
      update: { machineId: machine.id, partId, description, hoursMachine, maintenanceType },
      create: { id, machineId: machine.id, partId, description, hoursMachine, maintenanceType },
    });
  }

  const alerts = [
    [
      "demo-alert-filtro-hidraulico",
      "Filtro hidráulico próximo da troca",
      "A Lexion 770 está próxima da janela recomendada para troca do filtro hidráulico.",
      RiskLevel.HIGH,
      parts[0].id,
    ],
    [
      "demo-alert-correia-rotor",
      "Correia do rotor com desgaste",
      "Desgaste acima da média detectado no conjunto do rotor.",
      RiskLevel.MEDIUM,
      parts[1].id,
    ],
    [
      "demo-alert-revisao-pendente",
      "Revisão preventiva pendente",
      "Revisão de 1250 horas deve ser agendada antes do próximo ciclo intenso.",
      RiskLevel.MEDIUM,
      parts[4].id,
    ],
  ] as const;

  for (const [id, title, message, riskLevel, partId] of alerts) {
    await prisma.alert.upsert({
      where: { id },
      update: {
        title,
        message,
        riskLevel,
        status: AlertStatus.OPEN,
        machineId: machine.id,
        partId,
      },
      create: {
        id,
        title,
        message,
        riskLevel,
        status: AlertStatus.OPEN,
        machineId: machine.id,
        partId,
      },
    });
  }

  await prisma.quoteRequest.upsert({
    where: { id: "demo-quote-filtro-hidraulico" },
    update: {
      producerId: producer.id,
      dealerId: dealer.id,
      machineId: machine.id,
      partId: parts[0].id,
      message: "Solicito cotação para reposição preventiva de filtros hidráulicos.",
      status: QuoteRequestStatus.PENDING,
    },
    create: {
      id: "demo-quote-filtro-hidraulico",
      producerId: producer.id,
      dealerId: dealer.id,
      machineId: machine.id,
      partId: parts[0].id,
      message: "Solicito cotação para reposição preventiva de filtros hidráulicos.",
      status: QuoteRequestStatus.PENDING,
    },
  });

  for (const season of [
    {
      id: "demo-season-soja-2026",
      cropType: "Soja",
      seasonName: "Soja 2026",
      startDate: new Date("2026-09-15"),
      endDate: new Date("2027-01-30"),
    },
    {
      id: "demo-season-milho-safrinha-2026",
      cropType: "Milho",
      seasonName: "Milho Safrinha 2026",
      startDate: new Date("2026-02-10"),
      endDate: new Date("2026-06-30"),
    },
  ]) {
    await prisma.cropSeason.upsert({
      where: { id: season.id },
      update: { ...season, regionId: region.id },
      create: { ...season, regionId: region.id },
    });
  }

  const components = [
    ["demo-component-hidraulico", "Sistema hidráulico", ComponentSystemType.HYDRAULIC],
    ["demo-component-rotor", "Rotor", ComponentSystemType.ROTOR],
    ["demo-component-motor", "Motor", ComponentSystemType.ENGINE],
    ["demo-component-combustivel", "Combustível", ComponentSystemType.FUEL],
  ] as const;

  for (const [id, name, systemType] of components) {
    await prisma.machineComponent.upsert({
      where: { id },
      update: { machineId: machine.id, name, systemType },
      create: { id, machineId: machine.id, name, systemType },
    });
  }

  const failureEvents = [
    [
      "demo-failure-hidraulico-001",
      "demo-component-hidraulico",
      parts[0].id,
      "SATURACAO_FILTRO",
      "HIGH",
      "Perda de pressão hidráulica durante operação de colheita.",
      "2026-01-08",
    ],
    [
      "demo-failure-rotor-001",
      "demo-component-rotor",
      parts[1].id,
      "DESGASTE_CORREIA",
      "MEDIUM",
      "Vibração irregular no conjunto do rotor.",
      "2026-01-18",
    ],
    [
      "demo-failure-combustivel-001",
      "demo-component-combustivel",
      parts[3].id,
      "RESTRICAO_FLUXO",
      "LOW",
      "Oscilação leve por restrição no filtro de combustível.",
      "2026-02-02",
    ],
  ] as const;

  for (const [id, componentId, partId, failureType, severity, description, occurredAt] of failureEvents) {
    await prisma.failureEvent.upsert({
      where: { id },
      update: {
        machineId: machine.id,
        componentId,
        partId,
        failureType,
        severity,
        description,
        occurredAt: new Date(occurredAt),
      },
      create: {
        id,
        machineId: machine.id,
        componentId,
        partId,
        failureType,
        severity,
        description,
        occurredAt: new Date(occurredAt),
      },
    });
  }

  for (const [id, hours, date, source] of [
    ["demo-hour-001", 1180, "2026-01-05", MachineHourSource.MANUAL],
    ["demo-hour-002", 1205, "2026-01-12", MachineHourSource.TELEMETRY],
    ["demo-hour-003", 1230, "2026-01-20", MachineHourSource.TELEMETRY],
    ["demo-hour-004", 1250, "2026-02-01", MachineHourSource.IMPORTED],
  ] as const) {
    await prisma.machineHourLog.upsert({
      where: { id },
      update: { machineId: machine.id, hours, date: new Date(date), source },
      create: { id, machineId: machine.id, hours, date: new Date(date), source },
    });
  }

  const aiLogs = [
    [
      "demo-ai-001",
      "Quais peças devo revisar antes da safra?",
      "Revise filtro hidráulico, correia do rotor, rolamento elevador e filtro combustível.",
      "positivo",
    ],
    [
      "demo-ai-002",
      "Qual item tem maior risco de ruptura?",
      "Filtro hidráulico apresenta maior risco por estoque abaixo do mínimo e demanda prevista alta.",
      "positivo",
    ],
    [
      "demo-ai-003",
      "Quando agendar a próxima manutenção?",
      "Agende a revisão preventiva antes de ultrapassar 1260 horas de máquina.",
      "neutro",
    ],
  ] as const;

  for (const [id, question, answer, userFeedback] of aiLogs) {
    await prisma.aIInteractionLog.upsert({
      where: { id },
      update: {
        userId: producerUser.id,
        question,
        answer,
        contextUsed: { machineId: machine.id, farmId: farm.id, dealerId: dealer.id },
        userFeedback,
      },
      create: {
        id,
        userId: producerUser.id,
        question,
        answer,
        contextUsed: { machineId: machine.id, farmId: farm.id, dealerId: dealer.id },
        userFeedback,
      },
    });
  }

  console.log("Seed AgroConnectAI concluído com dados fictícios.");
}

main()
  .catch((error) => {
    console.error("Erro ao executar seed AgroConnectAI:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
