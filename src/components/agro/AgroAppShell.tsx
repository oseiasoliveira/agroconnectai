import type { ReactNode } from "react";
import { Building2, Leaf } from "lucide-react";
import { AgroBrand } from "./AgroBrand";
import { navigationGroups } from "./agro-data";
import type { AgroSection, AgroView } from "./types";

type AgroAppShellProps = {
  children: ReactNode;
  view: AgroView;
  activeSection: AgroSection;
  onViewChange: (view: AgroView) => void;
  onSectionChange: (section: AgroSection) => void;
};

export function AgroAppShell({
  children,
  view,
  activeSection,
  onViewChange,
  onSectionChange,
}: AgroAppShellProps) {
  return (
    <section className="agro-app">
      <aside className="agro-sidebar">
        <AgroBrand compact />

        <nav>
          {navigationGroups.map((group, groupIndex) => (
            <div className="agro-menu-section" key={group.title ?? groupIndex}>
              {group.title ? <small>{group.title}</small> : null}
              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    className={`agro-menu-item ${
                      activeSection === item.id ? "active" : ""
                    }`}
                    key={item.label}
                    type="button"
                    onClick={() => onSectionChange(item.id)}
                  >
                    <Icon aria-hidden="true" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </nav>
      </aside>

      <section className="agro-main">
        <header className="agro-topbar">
          <div>
            <h2>{view === "producer" ? "Olá, João!" : "Olá, Lucas!"}</h2>
            <small>Fazenda Santa Helena • Rio Verde - GO</small>
          </div>

          <div className="agro-view-toggle">
            <button
              className={view === "producer" ? "active" : ""}
              type="button"
              onClick={() => onViewChange("producer")}
            >
              <Leaf aria-hidden="true" />
              Produtor
            </button>
            <button
              className={view === "dealer" ? "active" : ""}
              type="button"
              onClick={() => onViewChange("dealer")}
            >
              <Building2 aria-hidden="true" />
              Concessionária
            </button>
          </div>
        </header>

        {children}
      </section>
    </section>
  );
}
