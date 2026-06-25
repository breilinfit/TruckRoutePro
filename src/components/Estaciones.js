import { useState } from "react";
import { useClaude } from "../hooks/useClaude";

export default function Estaciones() {
  const [ciudad, setCiudad] = useState("");
  const [cadena, setCadena] = useState("ambas");
  const [mapUrl, setMapUrl] = useState("");
  const { ask, loading, result } = useClaude();

  const cadenaMap = {
    ambas: "Pilot Flying J TA Travel Center",
    pilot: "Pilot Flying J",
    ta: "TA Travel Center",
  };
  const cadenaTexto = {
    ambas: "Pilot Flying J y TA Travel Center",
    pilot: "Pilot Flying J",
    ta: "TA Travel Center",
  };

  async function buscar() {
    if (!ciudad) { alert("Ingresa una ubicación."); return; }
    setMapUrl(`https://maps.google.com/maps?q=${encodeURIComponent(cadenaMap[cadena] + " truck stop " + ciudad)}&output=embed&hl=es`);
    await ask(`Busca estaciones ${cadenaTexto[cadena]} cerca de: ${ciudad}. Camión 5 ejes dry van.
Responde en español. Para cada estación:
- Nombre y cadena (Pilot FJ o TA)
- Dirección y número de salida (exit) de la interestatal más cercana
- Servicios: duchas 🚿, restaurante 🍔, parking camiones 🅿️, DEF ♻️, lavado 🚿, escala ⚖️
- Precio del diésel si disponible
- Horario (¿24 horas?)
Lista las 5 mejores opciones. Sé específico con exit numbers.`);
  }

  return (
    <div>
      <div className="card">
        <div className="card-title">🏪 Estaciones de servicio</div>
        <div className="field-group">
          <label className="field-label">Ubicación o ruta</label>
          <input type="text" value={ciudad} onChange={e=>setCiudad(e.target.value)} placeholder="I-95 Georgia, Jacksonville FL..." />
        </div>
        <div className="field-group">
          <label className="field-label">Cadena</label>
          <select value={cadena} onChange={e=>setCadena(e.target.value)}>
            <option value="ambas">Pilot Flying J + TA Travel Center</option>
            <option value="pilot">Solo Pilot Flying J</option>
            <option value="ta">Solo TA Travel Center</option>
          </select>
        </div>
        <button className="btn btn-primary" onClick={buscar} disabled={loading}>
          {loading ? "⏳ Buscando..." : "🔍 Buscar estaciones"}
        </button>
      </div>

      {mapUrl && (
        <div className="map-frame">
          <iframe src={mapUrl} title="Mapa estaciones" allowFullScreen loading="lazy" />
        </div>
      )}

      {result && <div className="result-box">{result}</div>}
    </div>
  );
}
