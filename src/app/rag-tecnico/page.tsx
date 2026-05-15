"use client";

import { FormEvent, useState } from "react";
import {
  Bot,
  FileText,
  Loader2,
  Search,
  UploadCloud,
} from "lucide-react";

type TechnicalDocument = {
  id: string;
  title: string;
  fileName: string;
  source: string;
  chunks: number;
};

type RagSource = {
  id: string;
  title: string;
  fileName: string;
  source: string;
  machineModel?: string | null;
  partCode?: string | null;
  preview: string;
};

export default function RagTecnicoPage() {
  const [documents, setDocuments] = useState<TechnicalDocument[]>([]);
  const [uploadMessage, setUploadMessage] = useState<string | null>(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const [sources, setSources] = useState<RagSource[]>([]);
  const [loadingUpload, setLoadingUpload] = useState(false);
  const [loadingQuery, setLoadingQuery] = useState(false);

  async function loadDocuments() {
    const response = await fetch("/api/documents/upload");
    const payload = (await response.json()) as {
      documents?: TechnicalDocument[];
      message?: string;
    };

    setDocuments(payload.documents ?? []);

    if (payload.message) {
      setUploadMessage(payload.message);
    }
  }

  async function handleUpload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoadingUpload(true);
    setUploadMessage("Processando documento tecnico...");

    try {
      const form = event.currentTarget;
      const formData = new FormData(form);
      const response = await fetch("/api/documents/upload", {
        method: "POST",
        body: formData,
      });
      const payload = (await response.json()) as { message?: string };

      setUploadMessage(payload.message ?? "Documento enviado.");

      if (response.ok) {
        form.reset();
        await loadDocuments();
      }
    } catch {
      setUploadMessage("Nao foi possivel enviar o documento agora.");
    } finally {
      setLoadingUpload(false);
    }
  }

  async function handleQuestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoadingQuery(true);
    setAnswer("Consultando a IA tecnica...");
    setSources([]);

    try {
      const response = await fetch("/api/rag/query", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question }),
      });
      const payload = (await response.json()) as {
        answer?: string;
        sources?: RagSource[];
      };

      setAnswer(payload.answer ?? "Nao consegui gerar uma resposta.");
      setSources(payload.sources ?? []);
    } catch {
      setAnswer("Nao foi possivel consultar a IA tecnica agora.");
    } finally {
      setLoadingQuery(false);
    }
  }

  return (
    <main className="agro-rag-page">
      <section className="agro-rag-hero">
        <div>
          <span>Modulo experimental</span>
          <h1>RAG Tecnico AgroConnectAI</h1>
          <p>
            Consulte manuais, catalogos de pecas e procedimentos de manutencao
            com linguagem simples para produtor e concessionaria.
          </p>
        </div>
        <Bot aria-hidden="true" />
      </section>

      <section className="agro-rag-grid">
        <form className="agro-card agro-rag-form" onSubmit={handleUpload}>
          <div className="agro-section-title">
            <h3>Upload de documento tecnico</h3>
            <UploadCloud aria-hidden="true" />
          </div>

          <label>
            Titulo
            <input name="title" placeholder="Manual CLAAS Lexion 770" />
          </label>

          <label>
            Fonte
            <input name="source" placeholder="Manual do fabricante" />
          </label>

          <label>
            Modelo da maquina
            <input name="machineModel" placeholder="Lexion 770" />
          </label>

          <label>
            Codigo da peca
            <input name="partCode" placeholder="FH-770" />
          </label>

          <label>
            Arquivo
            <input name="file" type="file" required />
          </label>

          <button className="agro-inline-action" disabled={loadingUpload} type="submit">
            {loadingUpload ? <Loader2 className="agro-spin" /> : <UploadCloud />}
            Enviar documento
          </button>

          {uploadMessage ? (
            <p className="agro-action-status">{uploadMessage}</p>
          ) : null}
        </form>

        <article className="agro-card">
          <div className="agro-section-title">
            <h3>Documentos enviados</h3>
            <button className="agro-icon-action" type="button" onClick={loadDocuments}>
              <FileText aria-hidden="true" />
            </button>
          </div>

          {documents.length === 0 ? (
            <div className="agro-empty-state">
              <FileText aria-hidden="true" />
              <h3>Nenhum documento tecnico ainda</h3>
              <p>
                Envie um manual ou catalogo textual para preparar a consulta
                tecnica por IA.
              </p>
            </div>
          ) : (
            <div className="agro-stack-list">
              {documents.map((document) => (
                <div className="agro-compact-row" key={document.id}>
                  <FileText aria-hidden="true" />
                  <div>
                    <strong>{document.title}</strong>
                    <small>
                      {document.fileName} - {document.source}
                    </small>
                  </div>
                  <span className="agro-risk low">{document.chunks} partes</span>
                </div>
              ))}
            </div>
          )}
        </article>
      </section>

      <section className="agro-card agro-rag-query">
        <div className="agro-section-title">
          <h3>Consultar IA Tecnica</h3>
          <Search aria-hidden="true" />
        </div>

        <form onSubmit={handleQuestion}>
          <textarea
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Ex.: Qual a causa provavel de aquecimento hidraulico?"
            required
          />
          <button className="agro-inline-action" disabled={loadingQuery} type="submit">
            {loadingQuery ? <Loader2 className="agro-spin" /> : <Bot />}
            Consultar IA Tecnica
          </button>
        </form>

        <div className="agro-rag-examples">
          <span>Qual a causa provavel de aquecimento hidraulico?</span>
          <span>Quais pecas revisar antes da colheita?</span>
          <span>Esse erro ja apareceu em manutencoes anteriores?</span>
        </div>

        {answer ? (
          <article className="agro-rag-answer">
            <h3>Resposta</h3>
            <p>{answer}</p>
          </article>
        ) : null}

        {sources.length > 0 ? (
          <article className="agro-rag-sources">
            <h3>Fontes usadas</h3>
            <div className="agro-stack-list">
              {sources.map((source) => (
                <div className="agro-compact-row" key={source.id}>
                  <FileText aria-hidden="true" />
                  <div>
                    <strong>{source.title}</strong>
                    <small>{source.preview}</small>
                  </div>
                  <span className="agro-risk low">{source.fileName}</span>
                </div>
              ))}
            </div>
          </article>
        ) : null}
      </section>
    </main>
  );
}
