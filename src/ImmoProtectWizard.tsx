import { useMemo, useState } from "react";
import "./immo.css";
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { motion, AnimatePresence } from "framer-motion";
import { IconGabledRoof, IconFlatRoof, IconMonoPitchRoof, IconOther } from "./icons";

/* Fix icono por defecto de Leaflet */
// Icono verde estilo pin usando DivIcon
const greenIcon = L.divIcon({
  className: "",
  html: '<div class="pin pin--green"><span class="pin-hole"></span></div>',
  iconSize: [24, 32],
  iconAnchor: [12, 30],
  popupAnchor: [0, -24],
});

/* Captura de clicks en mapa */
function MapClicker({ onPick }: { onPick: (lat: number, lng: number) => void }) {
  useMapEvents({ click(e) { onPick(e.latlng.lat, e.latlng.lng); } });
  return null;
}

/* Tipos para Nominatim */
type OSMReverse = {
  display_name?: string;
  address?: {
    road?: string; house_number?: string; suburb?: string;
    city?: string; town?: string; village?: string;
    postcode?: string; state?: string; country?: string;
  };
};

/* Reverse geocoding (en prod úsalo vía backend/proxy) */
async function reverseGeocode(lat: number, lng: number): Promise<OSMReverse | null> {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=jsonv2&addressdetails=1`;
    const res = await fetch(url, {
      headers: {
        "Accept-Language": "es-ES,en;q=0.8",
        "User-Agent": "ImmoProtect/1.0 (contacto: contacto@tudominio.com)"
      }
    });
    if (!res.ok) return null;
    return (await res.json()) as OSMReverse;
  } catch { return null; }
}

/* Forward geocoding (structured) */
async function forwardGeocode(addr: { street?: string; houseNumber?: string; city?: string; postalCode?: string }): Promise<OSMReverse | null> {
  try {
    const params = new URLSearchParams({
      format: "jsonv2",
      addressdetails: "1",
      country: "DE",
    });
    if (addr.street || addr.houseNumber) params.set("street", [addr.houseNumber, addr.street].filter(Boolean).join(" "));
    if (addr.city) params.set("city", addr.city);
    if (addr.postalCode) params.set("postalcode", addr.postalCode);
    const url = `https://nominatim.openstreetmap.org/search?${params.toString()}`;
    const res = await fetch(url, {
      headers: {
        "Accept-Language": "de-DE,en;q=0.8",
        "User-Agent": "ImmoProtect/1.0 (contact: contacto@tudominio.com)",
      },
    });
    if (!res.ok) return null;
    const arr = (await res.json()) as any[];
    if (!arr?.length) return null;
    return arr[0] as unknown as OSMReverse;
  } catch { return null; }
}

type Address = { street: string; houseNumber: string; postalCode: string; city: string; lat: number; lng: number };
type Form = {
  insuranceType: string | null;
  buildingType: string | null;
  roofType: string | null;
  roofMaterial: string | null;
  yearBuilt?: string;
  floors?: string;
  livingArea?: string;
  address: Address;
};

const INS: readonly string[] = [
  "Wohngebäudeversicherung",
  "Haus- & Grundbesitzerhaftpflicht",
  "Elementarschaden-Zusatz",
] as const;

const BUILD: readonly string[] = [
  "Einfamilienhaus",
  "Mehrfamilienhaus",
  "WEG (Comunidad)",
  "Gewerbeimmobilie",
  "Mischobjekt",
] as const;

const ROOF: readonly string[] = ["Satteldach", "Flachdach", "Pultdach", "Anderes"] as const;

export default function ImmoProtectWizard({
  preset,
  initialStep,
}: {
  preset?: Partial<Form>;
  initialStep?: number;
}) {
  const [step, setStep] = useState<number>(initialStep ?? 0);
  const [form, setForm] = useState<Form>({
    insuranceType: preset?.insuranceType ?? null,
    buildingType: preset?.buildingType ?? null,
    roofType: preset?.roofType ?? null,
    roofMaterial: preset?.roofMaterial ?? null,
    yearBuilt: preset?.yearBuilt ?? "",
    floors: preset?.floors ?? "",
    livingArea: preset?.livingArea ?? "",
    address: preset?.address ?? { street: "Musterstraße", houseNumber: "12", postalCode: "10115", city: "Berlin", lat: 52.52, lng: 13.405 },
  });
  const [suggested, setSuggested] = useState<string>("");

  const onInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    if (id === "yearBuilt" || id === "floors" || id === "livingArea") setForm((f) => ({ ...f, [id]: value }));
    else setForm((f) => ({ ...f, address: { ...f.address, [id === "postalCode" ? "postalCode" : id]: value } }));
  };

  const onSelect = (key: "buildingType" | "roofType" | "roofMaterial") =>
    (e: React.ChangeEvent<HTMLSelectElement>) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const canNext = useMemo(() => {
    if (step === 0) return !!form.insuranceType;
    if (step === 1) return !!form.buildingType;
    if (step === 2) return !!form.roofType; // Solo Dachtyp requerido
    if (step === 3) { const a = form.address; return !!a.street && !!a.houseNumber && !!a.postalCode && !!a.city && !!a.lat && !!a.lng; }
    return true;
  }, [step, form]);

  const fillAddressFromCoords = async (lat: number, lng: number) => {
    const data = await reverseGeocode(lat, lng);
    if (data?.address) {
      const a = data.address;
      const street = a.road || "";
      const houseNumber = a.house_number || "";
      const city = a.city || a.town || a.village || a.suburb || "";
      const postalCode = a.postcode || "";
      setForm((f) => ({ ...f, address: { ...f.address, street, houseNumber, city, postalCode, lat, lng } }));
      setSuggested(data.display_name || `${street} ${houseNumber}, ${postalCode} ${city}`);
    } else {
      setForm((f) => ({ ...f, address: { ...f.address, lat, lng } }));
      setSuggested("");
    }
  };

  return (
    <div className="immo-wrap">
      <div className="wizard">
        <h1 className="immo-title">Gebäudeversicherung · Assistent</h1>
        <div className="immo-sub">Schritt {step + 1} von 4 — Versicherung → Haustyp → Dach → Adresse</div>

        <div className="card">
          <div className="card-h">Assistent</div>

          <div className="card-c">
            {/* progreso dinámico */}
            <div className="progress" style={{ marginBottom: 16 }}>
              <div className="progress-top">{Math.round(((step + 1) / 4) * 100)}% geschafft</div>
              <div className="progress-bar"><span style={{ width: `${((step + 1) / 4) * 100}%` }} /></div>
            </div>
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div key="s0" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                  <div className="grid-choices">
                    {INS.map((label) => (
                      <button
                        key={label}
                        onClick={() => setForm((f) => ({ ...f, insuranceType: label }))}
                        className={`choice ${form.insuranceType === label ? "choice--active" : ""}`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 1 && (
                <motion.div key="s1" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                  <div className="form-grid-2">
                    <div className="field">
                      <label className="label">Haustyp</label>
                      <select value={form.buildingType ?? ""} onChange={onSelect("buildingType")} className="select">
                        <option value="">Bitte wählen</option>
                        {BUILD.map((b) => (<option key={b} value={b}>{b}</option>))}
                      </select>
                    </div>

                    <div className="field">
                      <label htmlFor="yearBuilt" className="label">Baujahr</label>
                      <input id="yearBuilt" type="number" value={form.yearBuilt} onChange={onInput} placeholder="1998" className="input" />
                    </div>

                    <div className="field">
                      <label htmlFor="floors" className="label">Anzahl Etagen</label>
                      <input id="floors" type="number" value={form.floors} onChange={onInput} placeholder="3" className="input" />
                    </div>

                    <div className="field">
                      <label htmlFor="livingArea" className="label">Wohnfläche (m²)</label>
                      <input id="livingArea" type="number" value={form.livingArea} onChange={onInput} placeholder="120" className="input" />
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div key="s2" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                  <h3 className="detail-q" style={{ marginTop: 0 }}>Welche Dachform hat Ihr Haus?</h3>
                  <div className="tile-grid">
                    {ROOF.map((r) => {
                      const Icon = r === "Satteldach" ? IconGabledRoof : r === "Flachdach" ? IconFlatRoof : r === "Pultdach" ? IconMonoPitchRoof : IconOther;
                      return (
                        <button key={r} className="tile" onClick={() => setForm((f) => ({ ...f, roofType: r }))}>
                          <div className="tile-ic" aria-hidden><Icon size={40} /></div>
                          <div className="tile-tx">{r}</div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div key="s3" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                  <h3 className="detail-q" style={{ marginTop: 0 }}>Verfügbarkeit prüfen</h3>
                  <div className="form-grid-2">
                    <div className="field">
                      <label htmlFor="postalCode" className="label">Postleitzahl</label>
                      <input id="postalCode" value={form.address.postalCode} onChange={onInput} placeholder="52064" className="input input--light" />
                    </div>
                    <div className="field">
                      <label htmlFor="city" className="label">Ort</label>
                      <input id="city" value={form.address.city} readOnly placeholder="Aachen" className="input input--light input--readonly" />
                    </div>
                    <div className="field">
                      <label htmlFor="street" className="label">Straße</label>
                      <input id="street" value={form.address.street} onChange={onInput} placeholder="Lagerhausstr." className="input input--light" />
                    </div>
                    <div className="field">
                      <label htmlFor="houseNumber" className="label">Hausnummer</label>
                      <input id="houseNumber" value={form.address.houseNumber} onChange={onInput} placeholder="23" className="input input--light" />
                    </div>
                  </div>

                  <div style={{ marginTop: 8 }}>
                    <button
                      type="button"
                      className="btn btn-accent"
                      onClick={async () => {
                        const data = await forwardGeocode({
                          street: form.address.street,
                          houseNumber: form.address.houseNumber,
                          city: form.address.city,
                          postalCode: form.address.postalCode,
                        });
                        if (data) {
                          // data es de /search, adaptamos a nuestro tipo
                          const a: any = (data as any).address || {};
                          const lat = parseFloat((data as any).lat);
                          const lng = parseFloat((data as any).lon);
                          const street = a.road || form.address.street;
                          const houseNumber = a.house_number || form.address.houseNumber;
                          const city = a.city || a.town || a.village || a.suburb || form.address.city;
                          const postalCode = a.postcode || form.address.postalCode;
                          setForm((f) => ({ ...f, address: { ...f.address, street, houseNumber, city, postalCode, lat, lng } }));
                          setSuggested((data as any).display_name || `${street} ${houseNumber}, ${postalCode} ${city}`);
                        } else {
                          setSuggested("");
                        }
                      }}
                    >
                      Adresse prüfen
                    </button>
                  </div>

                  {suggested && (
                    <div className="address-ok">
                      <strong>Wir haben Ihre Adresse gefunden!</strong>
                    </div>
                  )}

                  <div className="map map--light" style={{ marginTop: 12 }}>
                    <MapContainer center={[form.address.lat, form.address.lng]} zoom={13} style={{ height: "100%", width: "100%" }}>
                      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" />
                      <Marker
                        position={[form.address.lat, form.address.lng]}
                        draggable={true}
                        icon={greenIcon}
                        eventHandlers={{
                          dragend: async (e: L.LeafletEvent) => {
                            const target = e.target as L.Marker;
                            const pos = (target as any).getLatLng() as { lat: number; lng: number };
                            await fillAddressFromCoords(pos.lat, pos.lng);
                          },
                        }}
                      >
                        <Popup>Zum Anpassen ziehen</Popup>
                      </Marker>

                      <MapClicker onPick={async (lat, lng) => { await fillAddressFromCoords(lat, lng); }} />
                    </MapContainer>
                  </div>

                  <div className="helper" style={{ marginTop: 10 }}>
                    Tipp: Klicken Sie auf die Karte oder ziehen Sie den Marker, um die Position anzupassen.
                  </div>

                  {suggested && (
                    <div className="helper" style={{ marginTop: 10 }}>
                      <strong>Vorgeschlagene Adresse: </strong>{suggested}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="card-f">
            <button className="btn" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>Zurück</button>
            {step < 3 ? (
              <button className="btn btn-primary" onClick={() => setStep((s) => Math.min(3, s + 1))} disabled={!canNext}>Weiter</button>
            ) : (
              <button className="btn btn-primary btn-cta" onClick={() => alert("Daten bereit für Angebot")} disabled={!canNext}>Ja, das ist mein Hausdach</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
