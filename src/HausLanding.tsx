import React from "react";
import "./immo.css";

type Tile = { id: string; title: string; desc?: string };
type Section = { id: string; title: string; tiles: Tile[] };

const SECTIONS: Section[] = [
  {
    id: "sachsubstanz",
    title: "Sachsubstanz-Risiken (Gebäudeversicherung)",
    tiles: [
      { id: "standardgefahren", title: "Standardgefahren", desc: "Feuer, Leitungswasser, Sturm, Hagel, Elementar" },
      { id: "vielegefahren", title: "Vielegefahren", desc: "Innere Unruhen, böswillige Beschäd., Streik, Aussperrung, Glas…" },
      { id: "spezialdeckung", title: "Spezialdeckung", desc: "„erweiterte“ unbenannte Gefahren, Techn. Gefahren" },
      { id: "feuerrohbau", title: "Feuerrohbau-Deckung" },
      { id: "unterversverzicht", title: "genereller Unterversicherungsverzicht" },
      { id: "fahrzeuganprall", title: "Fahrzeuganprall, Rauch, Überschall, Gefahren d. Techn. Vers., Glasbruch…" },
      { id: "rohrverstopfung", title: "Spezialklauseln – Rohrverstopfungen, Presswasser, Regiekosten etc." },
      { id: "pv", title: "Photovoltaik-/ Solaranlagen-Deckung" },
    ],
  },
  {
    id: "haftpflicht",
    title: "Haftpflicht-Risiken (Absicherung gegen Ansprüche Dritter) u. Kostenrisiken",
    tiles: [
      { id: "hausgrund", title: "Haus- u. Grundbesitzer-Haftpflicht" },
      { id: "umwelt", title: "Umwelt- bzw. Gewässerschaden-Haftpflicht" },
      { id: "sonderklauseln", title: "Sonderklauseln" },
      { id: "immorecht", title: "Immobilien-Rechtsschutz" },
    ],
  },
  {
    id: "nutzungsausfall",
    title: "Nutzungsausfall-Risiken (Liquiditätsabsicherung)",
    tiles: [
      { id: "mietnomaden", title: "Mietnomaden-Versicherung (Einmietbetrüger)" },
      { id: "mietausfall", title: "Mietausfall-Versicherung mit Haftzeit 48 Monate" },
      { id: "insolvenz", title: "Insolvenz- u. Insolvenzanfechtungs-Versicherung" },
      { id: "hausgeld", title: "Hausgeldzahlung" },
    ],
  },
  {
    id: "bauwesen",
    title: "Neu- und Umbau-Risiken (Bauwesen-Absicherung)",
    tiles: [
      { id: "deckung_baubeginn", title: "Deckung ab Baubeginn ohne Voranmeldung" },
      { id: "nahtlos", title: "Nahtlose Deckung ab Fertigstellung" },
      { id: "passgenau", title: "Passgenaue Abgrenzung zur Gebäudeversicherung" },
      { id: "bauherren", title: "Bauleistungsvers. / Bauherren-Haftpflicht" },
    ],
  },
];

export default function HausLanding({
  onSelect,
}: {
  onSelect: (payload: { section: string; tileId: string; label: string }) => void;
}) {
  return (
    <div className="immo-wrap house-wrap">
      {/* Techo / Roof */}
      <div className="roof">
        <div className="roof-logo" aria-hidden />
        <div className="roof-brand">Immo-Protect</div>
        <div className="sun" aria-hidden />
      </div>

      {/* Fachada */}
      <div className="house card">
        {SECTIONS.map((s, idx) => (
          <div
            key={s.title}
            className={`floor ${idx === SECTIONS.length - 1 ? 'floor--ground' : ''}`}
            onClick={() => onSelect({ section: s.title, tileId: s.id, label: s.title })}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onSelect({ section: s.title, tileId: s.id, label: s.title }); }}
          >
            <div className="floor-title">{s.title}</div>
            <div className="floor-row">
              {(() => {
                const mid = Math.ceil(s.tiles.length / 2);
                const left = s.tiles.slice(0, mid);
                const right = s.tiles.slice(mid);
                const isGround = idx === SECTIONS.length - 1;
                return (
                  <>
                    <div className="windows-side windows-left">
                      {left.map((t) => (
                        <div key={t.id} className="window">
                          <div className="window-title">{t.title}</div>
                          {t.desc && <div className="window-desc">{t.desc}</div>}
                        </div>
                      ))}
                    </div>

                    {isGround ? (
                      <div className="door-img" aria-hidden />
                    ) : (
                      <div className="spacer" aria-hidden />
                    )}

                    <div className="windows-side windows-right">
                      {right.map((t) => (
                        <div key={t.id} className="window">
                          <div className="window-title">{t.title}</div>
                          {t.desc && <div className="window-desc">{t.desc}</div>}
                        </div>
                      ))}
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        ))}

        <div className="house-footer">
          Auf dieses Fundament können Sie bauen! Professioneller Service: eigene Schadenbearbeitung · eigenes Inkasso · eigenes Wording · Summenermittlung · Analysen · Schulungen etc.
        </div>
      </div>

      <div className="tree-img" aria-hidden />
    </div>
  );
}
