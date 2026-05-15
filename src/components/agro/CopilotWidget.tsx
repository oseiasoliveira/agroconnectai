"use client";

import { useMemo, useState } from "react";
import {
  Bot,
  CheckCircle2,
  MapPin,
  SendHorizonal,
  SunMedium,
} from "lucide-react";
import type { AgroView } from "./types";

type CopilotWidgetProps = {
  userType: AgroView;
};

export function CopilotWidget({ userType }: CopilotWidgetProps) {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [userQuestion, setUserQuestion] = useState(
    "Quais peças devo revisar antes da safra?",
  );
  const [aiAnswer, setAiAnswer] = useState(
    "Pergunte sobre manutenção preventiva, previsão de peças, risco operacional, estoque ou compra recomendada.",
  );

  const answerLines = useMemo(() => aiAnswer.split("\n"), [aiAnswer]);

  async function askCopilot() {
    const normalizedQuestion = question.trim();

    if (!normalizedQuestion || loading) {
      return;
    }

    setLoading(true);
    setUserQuestion(normalizedQuestion);
    setAiAnswer("Analisando dados operacionais...");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: normalizedQuestion,
          userType,
        }),
      });

      const data = (await response.json()) as { answer?: string };

      setAiAnswer(
        data.answer ??
          "Não consegui gerar uma resposta agora. Tente novamente em instantes.",
      );
      setQuestion("");
    } catch {
      setAiAnswer(
        "Não consegui conectar ao Copilot agora. Verifique a conexão com o servidor e tente novamente.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <aside className="agro-side-panel">
      <article className="agro-card agro-copilot-card">
        <div className="agro-copilot-header">
          <Bot aria-hidden="true" />
          <div>
            <h3>IA Copilot</h3>
            <small>Seu assistente operacional</small>
          </div>
        </div>

        <div className="agro-chat-body">
          <div className="agro-bubble user">{userQuestion}</div>

          <div className="agro-bubble ai">
            {answerLines.map((line, index) => (
              <span key={`${line}-${index}`}>
                {line}
                {index < answerLines.length - 1 ? <br /> : null}
              </span>
            ))}
          </div>

          <div className="agro-chat-input">
            <input
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  askCopilot();
                }
              }}
              placeholder="Faça uma pergunta..."
            />
            <button
              type="button"
              onClick={askCopilot}
              aria-label="Enviar pergunta"
              disabled={loading}
            >
              <SendHorizonal aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>

      <article className="agro-card agro-weather-card">
        <h3>Condições da região</h3>
        <small className="agro-location">
          <MapPin aria-hidden="true" />
          Rio Verde - GO
        </small>

        <div className="agro-weather-main">
          <div className="agro-weather-icon">
            <SunMedium aria-hidden="true" />
          </div>
          <div>
            <strong>28°C</strong>
            <br />
            <small>Parcialmente nublado</small>
          </div>
        </div>

        <div className="agro-tag">
          <CheckCircle2 aria-hidden="true" />
          Condições favoráveis para colheita
        </div>
      </article>
    </aside>
  );
}
