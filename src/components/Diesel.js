import { useState } from "react";
import { useClaude } from "../hooks/useClaude";

export default function Diesel() {
  const [ciudad, setCiudad] = useState("");
  const [mapUrl, setMapUrl] = useState("");
  const { ask, loading, result } = useClaude();

  async function buscar() {
    if (!ciudad) { alert("Ingresa un estado o ciudad."); return; }
    setMapUrl(`https://maps.google.com/maps?q=${encodeURIComponent("diesel truck stop " + ciudad)}&output=embed&hl=es`);
    await ask(`Eres asistente para camioneros en EE.UU. Busca precios ACTUALES del diésel para camiones en: ${ciudad}.
Responde en español:
⛽ PRECIO ACTUAL del diésel por galón (promedio estatal o local)
📊 COMPARACIÓN con el promedio nacional actual
🏆 MEJORES ESTACIONES: Pilot Flying J y TA Travel Center con precios si disponibles
💡 CONSEJO: cuánto costaría llenar un tanque de 150-200 galones a ese precio
Usa datos más recientes disponibles. Precio en USD/gal.`);
  }

  return (
    <div>
      <div className="card">
        <div className="card-title">⛽ Precios de diésel</div>
        <div className="field-group">
          <label className="field-label">Estado o ciudad</label>
          <input type="text" value={ciudad} onChange={e=>setCiudad(e.target.value)} placeholder="Florida, Georgia, Texas..." />
        </div>
        <button className="btn btn-primary" onClick={buscar} disabled={loading}>
          {loading ? "⏳ Buscando..." : "🔍 Ver precios de diésel"}
        </button>
      </div>

      {mapUrl && (
        <div className="map-frame">
          <iframe src={mapUrl} title="Mapa diésel" allowFullScreen loading="lazy" />
        </div>
      )}

      {result && <div className="result-box">{result}</div>}
    </div>
  );
}
