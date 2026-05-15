import { CopilotWidget } from "./CopilotWidget";
import { AgroSectionView } from "./AgroSectionView";
import { MvpDashboard } from "./MvpDashboard";
import type { AgroSection, AgroView } from "./types";

type AgroDashboardProps = {
  view: AgroView;
  activeSection: AgroSection;
};

export function AgroDashboard({ view, activeSection }: AgroDashboardProps) {
  if (activeSection !== "dashboard") {
    return (
      <section className="agro-dashboard-grid">
        <div className="agro-content-grid">
          <AgroSectionView section={activeSection} view={view} />
        </div>

        <CopilotWidget userType={view} />
      </section>
    );
  }

  return (
    <MvpDashboard view={view} />
  );
}
