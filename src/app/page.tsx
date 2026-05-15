"use client";

import { useState } from "react";
import { AgroAppShell } from "@/components/agro/AgroAppShell";
import { AgroDashboard } from "@/components/agro/AgroDashboard";
import { AgroLogin } from "@/components/agro/AgroLogin";
import type { AgroSection, AgroView } from "@/components/agro/types";

export default function Home() {
  const [entered, setEntered] = useState(false);
  const [view, setView] = useState<AgroView>("producer");
  const [activeSection, setActiveSection] = useState<AgroSection>("dashboard");

  return (
    <main className={`agro-screen ${view}`}>
      {!entered ? (
        <AgroLogin onEnter={() => setEntered(true)} />
      ) : (
        <AgroAppShell
          view={view}
          activeSection={activeSection}
          onViewChange={setView}
          onSectionChange={setActiveSection}
        >
          <AgroDashboard view={view} activeSection={activeSection} />
        </AgroAppShell>
      )}
    </main>
  );
}
