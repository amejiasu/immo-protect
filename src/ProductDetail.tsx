import React from "react";
import "./immo.css";
import { IconRowHouse, IconSemiDetached, IconSingleFamily, IconCommercial, IconMultiFamily, IconOther } from "./icons";

const TYPES = [
  { id: "reihenhaus", label: "Reihenhaus" },
  { id: "doppelhaushälfte", label: "Doppelhaushälfte" },
  { id: "einfamilienhaus", label: "Einfamilienhaus" },
  { id: "gewerbe", label: "Gewerbe" },
  { id: "mehrfamilienhaus", label: "Mehrfamilienhaus" },
  { id: "anderes", label: "Anderes" },
];

export default function ProductDetail({
  insuranceType,
  onBack,
  onChoose,
  stepIndex = 1,
  totalSteps = 4,
}: {
  insuranceType: string;
  onBack: () => void;
  onChoose: (buildingType: string) => void;
  stepIndex?: number; // 0-based
  totalSteps?: number;
}) {
  const percent = Math.round(((stepIndex + 1) / totalSteps) * 100);
  return (
    <div className="immo-wrap">
      <div className="wizard" style={{ maxWidth: 760 }}>
        <div className="detail-head">
          <h2 className="detail-title">Jetzt kostenlos Verfügbarkeit prüfen!</h2>
        </div>

        <div className="card">
          <div className="card-c">
            <div className="progress">
              <div className="progress-top">{percent}% geschafft</div>
              <div className="progress-bar"><span style={{ width: `${percent}%` }} /></div>
            </div>

            <h3 className="detail-q">In welchem Haustyp wohnen Sie?</h3>

            <div className="tile-grid">
              {TYPES.map((t) => {
                const Icon =
                  t.id === "reihenhaus" ? IconRowHouse :
                  t.id === "doppelhaushälfte" ? IconSemiDetached :
                  t.id === "einfamilienhaus" ? IconSingleFamily :
                  t.id === "gewerbe" ? IconCommercial :
                  t.id === "mehrfamilienhaus" ? IconMultiFamily :
                  IconOther;
                return (
                  <button key={t.id} className="tile" onClick={() => onChoose(t.label)}>
                    <div className="tile-ic" aria-hidden><Icon size={40} /></div>
                    <div className="tile-tx">{t.label}</div>
                  </button>
                );
              })}
            </div>

            <div className="detail-meta">Produkt: {insuranceType}</div>
          </div>

          <div className="card-f">
            <button className="btn" onClick={onBack}>Zurück</button>
          </div>
        </div>
      </div>
    </div>
  );
}
