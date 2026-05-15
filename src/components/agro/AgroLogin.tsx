import { Gauge, Globe2, Handshake, LockKeyhole, Mail, Target } from "lucide-react";
import { AgroBrand } from "./AgroBrand";

type AgroLoginProps = {
  onEnter: () => void;
};

const benefits = [
  {
    icon: Gauge,
    title: "Mais produtividade",
    detail: "Menos paradas",
  },
  {
    icon: Target,
    title: "Decisões",
    detail: "baseadas em dados",
  },
  {
    icon: Handshake,
    title: "Conexão entre",
    detail: "produtor e concessionária",
  },
];

export function AgroLogin({ onEnter }: AgroLoginProps) {
  return (
    <section className="agro-login-page">
      <aside className="agro-login-panel">
        <AgroBrand subtitle="Inteligência que conecta o Agro!" />

        <div className="agro-login-card">
          <h2>Bem-vindo de volta!</h2>
          <p>Acesse sua conta para continuar.</p>

          <div className="agro-form-group">
            <label htmlFor="email">E-mail</label>
            <span className="agro-input-shell">
              <Mail aria-hidden="true" />
              <input id="email" type="email" placeholder="seu@email.com.br" />
            </span>
          </div>

          <div className="agro-form-group">
            <label htmlFor="password">Senha</label>
            <span className="agro-input-shell">
              <LockKeyhole aria-hidden="true" />
              <input id="password" type="password" placeholder="Sua senha" />
            </span>
          </div>

          <div className="agro-login-options">
            <label>
              <input type="checkbox" /> Lembrar-me
            </label>
            <a href="#">Esqueci minha senha</a>
          </div>

          <button className="agro-btn-primary" type="button" onClick={onEnter}>
            Entrar
          </button>

          <p className="agro-login-separator">ou continue com</p>

          <button className="agro-btn-google" type="button">
            <Globe2 aria-hidden="true" />
            Google
          </button>
        </div>
      </aside>

      <section className="agro-login-hero">
        <div className="agro-login-hero-content">
          <h2>
            Inteligência
            <br />
            que conecta o <span>Agro.</span>
          </h2>
          <p>
            Previsão de demanda, manutenção preventiva e decisões inteligentes
            para produtores e concessionárias.
          </p>
        </div>

        <div className="agro-login-benefits">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div className="agro-benefit" key={benefit.title}>
                <Icon aria-hidden="true" />
                <span>{benefit.title}</span>
                <small>{benefit.detail}</small>
              </div>
            );
          })}
        </div>
      </section>
    </section>
  );
}
