import React, { useState } from "react";
import HausLanding from "./HausLanding";
import ImmoProtectWizard from "./ImmoProtectWizard";
import HomeES from "./HomeES";
import ProductDetail from "./ProductDetail";

export default function App() {
  const [view, setView] = useState<"home" | "landing" | "detail" | "wizard">("landing");
  const [preset, setPreset] = useState<{ insuranceType?: string; buildingType?: string } | null>(null);

  if (view === "home") {
    return (
      <HomeES
        onStartWizard={() => setView("wizard")}
        onExploreCoverage={() => setView("landing")}
      />
    );
  }

  if (view === "landing") {
    return (
      <HausLanding
        onSelect={(p) => {
          // usa el título elegido como tipo de seguro preseleccionado (puedes mapearlo a tus IDs reales)
          setPreset({ insuranceType: p.label });
          setView("detail");
        }}
      />
    );
  }

  if (view === "detail" && preset?.insuranceType) {
    return (
      <ProductDetail
        insuranceType={preset.insuranceType}
        onBack={() => setView("landing")}
        onChoose={(buildingType) => {
          setPreset((p) => ({ ...(p ?? {}), buildingType }));
          setView("wizard");
        }}
      />
    );
  }

  // Wizard: puedes pasar la preselección vía props o almacenarla en algún store
  return (
    <ImmoProtectWizard
      /* inicia en paso 2 (techo) si ya se eligió buildingType */
      preset={{
        insuranceType: preset?.insuranceType ?? null,
        buildingType: preset?.buildingType ?? null,
      }}
      initialStep={preset?.buildingType ? 2 : preset?.insuranceType ? 1 : 0}
    />
  );
}
