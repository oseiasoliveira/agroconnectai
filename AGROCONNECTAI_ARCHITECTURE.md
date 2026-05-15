# AgroConnectAI Architecture

## 1. Visao do negocio

O AgroConnectAI e uma plataforma SaaS para conectar produtores rurais e concessionarias agricolas. O objetivo e reduzir paradas de maquina, antecipar demanda de pecas, organizar manutencoes e apoiar decisoes com IA operacional.

## 2. Publico-alvo

- Produtores rurais que precisam acompanhar maquinas, horas, alertas e manutencoes.
- Concessionarias que precisam prever demanda, evitar ruptura de estoque e receber oportunidades de orcamento.
- Equipes tecnicas que futuramente vao consultar manuais, catalogos e historico de manutencao com IA.

## 3. Fluxo do produtor

1. Acessa o dashboard.
2. Visualiza maquinas da fazenda, horas atuais e status operacional.
3. Acompanha alertas e proximas manutencoes.
4. Consulta previsao de pecas.
5. Solicita orcamento para a concessionaria quando uma peca tem risco alto.
6. Usa o IA Copilot para perguntas simples sobre manutencao, risco e compra de pecas.

## 4. Fluxo da concessionaria
gr
1. Acessa o dashboard da concessionaria.
2. Visualiza estoque, minimo, risco de ruptura e demanda prevista.
3. Acompanha oportunidades recebidas dos produtores.
4. Usa recomendacoes de compra para repor pecas criticas.
5. Usa o IA Copilot para analisar estoque, previsoes e riscos.

## 5. Fluxo de manutencao

As manutencoes ficam associadas a maquinas e, opcionalmente, a pecas. No MVP, elas alimentam a visao de proximas manutencoes e ajudam o Copilot a responder perguntas operacionais.

## 6. Fluxo de previsao

O motor simples `calcularPrevisaoPeca` usa horas atuais, vida util da peca, estoque, estoque minimo, fator safra e demanda historica opcional. A saida define risco, demanda prevista, compra recomendada e explicacao em portugues simples.

## 7. Modelos visiveis no MVP

- User
- Producer
- Dealer
- Farm
- Machine
- Part
- Stock
- MaintenanceOrder
- Alert
- Prediction
- QuoteRequest

## 8. Modelos preparados para futuro

- MachineComponent
- FailureEvent
- CropSeason
- Region
- AIInteractionLog
- MachineHourLog
- PartCategory
- MachineBrand
- SystemEvent
- TechnicalDocument
- DocumentChunkMetadata

Esses modelos existem para crescimento tecnico, analytics, auditoria, IA e RAG, mas nao aparecem no dashboard principal do MVP.

## 9. IA Copilot

A rota `POST /api/chat` recebe pergunta, tipo de usuario e usuario opcional. Ela consulta maquinas, pecas, estoque, alertas, previsoes e manutencoes no MySQL. A resposta e gerada em portugues simples com foco em manutencao preventiva, previsao de pecas, risco operacional e recomendacao. Toda pergunta e resposta e salva em `AIInteractionLog`, invisivel no frontend.

## 10. RAG Tecnico

O RAG tecnico prepara upload e consulta de documentos como manuais, catalogos, ordens de servico e procedimentos. O MySQL guarda metadados em `TechnicalDocument` e `DocumentChunkMetadata`. O Pinecone guarda embeddings por chunk. A pagina experimental fica em `/rag-tecnico` e nao aparece no menu principal.

Rotas:

- `POST /api/documents/upload`
- `GET /api/documents/upload`
- `POST /api/rag/query`

## 11. O que entra no MVP

- Login visual.
- Dashboard produtor.
- Dashboard concessionaria.
- Dados demonstrativos e endpoints preparados para MySQL.
- Previsao simples de pecas.
- Fluxo produtor para concessionaria via solicitacao de orcamento.
- IA Copilot basica.
- Eventos internos invisiveis.
- RAG tecnico experimental fora do menu principal.

## 12. O que nao entra no MVP

- Marketplace completo.
- Autenticacao real com permissoes avancadas.
- Telemetria real de maquinas.
- Forecasting estatistico avancado.
- Exibicao de FailureEvent, CropSeason, Region, AIInteractionLog, MachineHourLog ou SystemEvent no dashboard.
- Gestao completa de documentos tecnicos no menu principal.

## 13. Roadmap futuro

- Telemetria de maquinas e integracao com sensores.
- Forecasting avancado por regiao, safra, clima e historico.
- Marketplace entre produtor, concessionaria e fornecedores.
- Agentes especializados para manutencao, estoque e compras.
- Integracao ERP para estoque, fiscal e pedidos.
- Visao computacional para leitura de placas, pecas, desgaste e documentos.
