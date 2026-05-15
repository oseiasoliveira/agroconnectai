# AgroConnectAI

**Inteligencia que conecta o Agro!**

SaaS em Next.js, TypeScript, Tailwind CSS, Prisma e MySQL para conectar produtor rural, fazenda, maquinas, pecas, manutencao, estoque, previsao de demanda, IA Copilot e RAG tecnico experimental.

## Requisitos

- Node.js 20+
- MySQL 8 ou MariaDB compativel
- Conta OpenAI para IA Copilot e embeddings
- Conta Pinecone para o modulo RAG tecnico

## Instalacao

```bash
npm install
```

Crie um arquivo `.env` na raiz:

```env
DATABASE_URL="mysql://usuario:senha@localhost:3306/agroconnectai"
OPENAI_API_KEY=""
OPENAI_MODEL="gpt-4o-mini"
OPENAI_EMBEDDING_MODEL="text-embedding-3-small"
PINECONE_API_KEY=""
PINECONE_INDEX=""
```

`PINECONE_INDEX` deve apontar para o host completo do indice Pinecone, por exemplo `https://meu-indice-xxxx.svc.us-east-1.pinecone.io`.

## Scripts

```bash
npm run dev
npm run build
npm run seed
npm run prisma:migrate
```

Scripts adicionais:

```bash
npm run prisma:generate
npm run prisma:push
npm run prisma:studio
npm run lint
```

## Banco MySQL local

1. Crie o banco:

```sql
CREATE DATABASE agroconnectai CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

2. Configure `DATABASE_URL` apontando para o banco local.
3. Em desenvolvimento, use:

```bash
npm run prisma:push
npm run seed
```

## Banco MySQL em producao

1. Crie o banco no provedor/cPanel.
2. Libere o IP da aplicacao em MySQL remoto, se necessario.
3. Use conexao sem SSL se o provedor exigir.
4. Configure `DATABASE_URL` com usuario, senha, host, porta `3306` e banco.
5. No deploy, rode:

```bash
npm run prisma:migrate
npm run build
```

## Desenvolvimento

```bash
npm run dev
```

Acesse:

```txt
http://127.0.0.1:3000
```

Modulo experimental RAG tecnico:

```txt
http://127.0.0.1:3000/rag-tecnico
```

## Observacoes

- O dashboard principal continua simples e mostra apenas o MVP.
- Models futuros, logs, eventos e metadados RAG ficam invisiveis no menu principal.
- Sem `OPENAI_API_KEY`, as rotas de IA retornam mensagens simples informando a configuracao pendente.
- Sem `PINECONE_API_KEY` e `PINECONE_INDEX`, o RAG tecnico fica preparado, mas nao indexa nem consulta embeddings.
