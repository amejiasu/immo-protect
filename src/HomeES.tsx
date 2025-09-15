import React from "react";
import "./immo.css";

export default function HomeES({
  onStartWizard,
  onExploreCoverage,
}: {
  onStartWizard: () => void;
  onExploreCoverage: () => void;
}) {
  return (
    <div className="immo-wrap">
      <header className="hero card">
        <div className="hero-b">
          <h1 className="hero-title">Immo‑Protect</h1>
          <p className="hero-sub">
            Soluciones de seguro para edificios en Alemania. Cotiza en minutos y descubre
            coberturas ajustadas a tu inmueble.
          </p>
          <div className="hero-cta">
            <button className="btn btn-primary" onClick={onStartWizard}>Cotizar ahora</button>
            <button className="btn" onClick={onExploreCoverage}>Explorar coberturas</button>
          </div>
        </div>
      </header>

      <section className="features">
        <div className="grid-2">
          <div className="feat card">
            <div className="card-h">Atención experta</div>
            <div className="card-c">Equipo con experiencia en inmuebles residenciales y comerciales.</div>
          </div>
          <div className="feat card">
            <div className="card-h">Proceso simple</div>
            <div className="card-c">Asistente paso a paso para recopilar los datos esenciales.</div>
          </div>
        </div>
      </section>

      <footer className="home-f">
        © {new Date().getFullYear()} Immo‑Protect · Todos los derechos reservados
      </footer>
    </div>
  );
}

