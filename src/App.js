import { useState } from "react";
import Ruta from "./components/Ruta";
import Diesel from "./components/Diesel";
import Estaciones from "./components/Estaciones";
import PesasDOT from "./components/PesasDOT";
import Historial from "./components/Historial";
import "./App.css";

const TABS = [
  { id: "ruta",       label: "Ruta",       icon: "🗺️" },
  { id: "diesel",     label: "Diésel",     icon: "⛽" },
  { id: "estaciones", label: "Estaciones", icon: "🏪" },
  { id: "dot",        label: "Pesas DOT",  icon: "⚖️" },
  { id: "historial",  label: "Historial",  icon: "📋" },
];

export default function App() {
  const [tab, setTab] = useState("ruta");

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">🚛</span>
            <div>
              <div className="logo-title">TruckRoute Pro</div>
              <div className="logo-sub">5 Ejes · Dry Van · Diésel</div>
            </div>
          </div>
          <div className="header-badges">
            <span className="badge blue">6.5 mpg</span>
            <span className="badge green">DOT Ready</span>
          </div>
        </div>
      </header>

      <nav className="tab-bar">
        {TABS.map(t => (
          <button
            key={t.id}
            className={"tab-btn" + (tab === t.id ? " active" : "")}
            onClick={() => setTab(t.id)}
          >
            <span className="tab-icon">{t.icon}</span>
            <span className="tab-label">{t.label}</span>
          </button>
        ))}
      </nav>

      <main className="main-content">
        {tab === "ruta"        && <Ruta />}
        {tab === "diesel"      && <Diesel />}
        {tab === "estaciones"  && <Estaciones />}
        {tab === "dot"         && <PesasDOT />}
        {tab === "historial"   && <Historial />}
      </main>
    </div>
  );
}
