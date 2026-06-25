import { useState } from "react";
import { useClaude } from "../hooks/useClaude";
import { saveRoute } from "../utils/historial";

export default function Ruta() {
  const [origen,   setOrigen]   = useState("");
  const [destino,  setDestino]  = useState("");
  const [pref,     setPref]     = useState("rapida");
  const [precio,   setPrecio]   = useState("3.85");
  const [mapUrl,   setMapUrl]   = useState("");
  const [stats,    setStats]    = useState(null);
  const { ask, loading, result } = useClaude();

  function getMapUrl(o, d) {
    const enc = (s) => encodeURIComponent(s);
    return `https://maps.google.com/maps?saddr=${enc(o)}&daddr=${enc(d)}&dirflg=h&output=embed&hl=es`;
  }

  function parseStats(texto) {
    const millas    = texto.match(/(\d[\d,.]+)\s*(millas|miles)/i)?.[1]?.replace(/,/g,"");
    const horas     = texto.match(/(\d+\.?\d*)\s*(horas?|hours?)/i)?.[1];
    const peajesArr = texto.match(/TOTAL PEAJES.*?\$\s*(\d+\.?\d*)/i);
    const combArr   = texto.match(/COMBUSTIBLE.*?\$\s*(\d+\.?\d*)/i);
    const totalArr  = texto.match(/TOTAL ESTIMADO.*?\$\s*(\d+\.?\d*)/i);
    return {
      millas:      millas  ? Math.round(parseFloat(millas)) : null,
      horas:       horas   ? parseFloat(horas).toFixed(1)   : null,
      peajes:      peajesArr ? Math.round(parseFloat(peajesArr[1])) : null,
      combustible: combArr   ? Math.round(parseFloat(combArr[1]))   : null,
      total:       totalArr  ? Math.round(parseFloat(totalArr[1]))  : null,
    };
  }

  async function calcular() {
    if (!origen || !destino) { alert("Ingresa origen y destino."); return; }
    const prefMap = { rapida:"más rápida", menos_peajes:"evitando peajes", interstatal:"solo interestatales" };
    setMapUrl(getMapUrl(origen, destino));

    const texto = await ask(`Eres experto en rutas para camioneros comerciales en EE.UU.
Ruta: ${origen} → ${destino}. Preferencia: ${prefMap[pref]}.
Camión: 5 ejes, dry van, diésel, ~80,000 lb peso bruto.

Responde en español con EXACTAMENTE este formato:

📍 RUTA PRINCIPAL:
[interestatales y autopistas en orden]

📏 DISTANCIA Y TIEMPO:
[X millas — Y horas de manejo]

🚧 PEAJES ESTIMADOS (5 ejes):
[lista peajes con costos]
TOTAL PEAJES: $XX

⛽ COMBUSTIBLE:
[galones a 6.5 mpg = X gal · a $${precio}/gal]
TOTAL COMBUSTIBLE: $XX

⚠️ RESTRICCIONES Y NOTAS:
[puertos DOT, puentes bajos, horas pico]

🏁 RESUMEN:
Peajes: $XX | Combustible: $XX
TOTAL ESTIMADO: $XX`);

    if (texto) {
      const s = parseStats(texto);
      setStats(s);
      saveRoute({ origen, destino, ...s });
    }
  }

  return (
    <div>
      <div className="card">
        <div className="card-title">🗺️ Planificar ruta</div>
        <div className="row2">
          <div className="field-group">
            <label className="field-label">Origen</label>
            <input type="text" value={origen} onChange={e=>setOrigen(e.target.value)} placeholder="Orlando, FL" />
          </div>
          <div className="field-group">
            <label className="field-label">Destino</label>
            <input type="text" value={destino} onChange={e=>setDestino(e.target.value)} placeholder="Atlanta, GA" />
          </div>
        </div>
        <div className="row2">
          <div className="field-group">
            <label className="field-label">Preferencia</label>
            <select value={pref} onChange={e=>setPref(e.target.value)}>
              <option value="rapida">Más rápida</option>
              <option value="menos_peajes">Menos peajes</option>
              <option value="interstatal">Solo interestatales</option>
            </select>
          </div>
          <div className="field-group">
            <label className="field-label">Precio diésel ($/gal)</label>
            <input type="number" value={precio} onChange={e=>setPrecio(e.target.value)} step="0.01" min="2" max="7" />
          </div>
        </div>
        <button className="btn btn-primary" onClick={calcular} disabled={loading}>
          {loading ? "⏳ Calculando..." : "🔍 Calcular ruta completa"}
        </button>
      </div>

      {stats && (
        <div className="stat-grid">
          {stats.millas      && <div className="stat-card"><div className="stat-val">{stats.millas.toLocaleString()}</div><div className="stat-lbl">Millas</div></div>}
          {stats.horas       && <div className="stat-card"><div className="stat-val">{stats.horas}h</div><div className="stat-lbl">Manejo</div></div>}
          {stats.peajes      && <div className="stat-card"><div className="stat-val">${stats.peajes}</div><div className="stat-lbl">Peajes</div></div>}
          {stats.combustible && <div className="stat-card"><div className="stat-val">${stats.combustible}</div><div className="stat-lbl">Combustible</div></div>}
          {stats.total       && <div className="stat-card highlight"><div className="stat-val accent">${stats.total}</div><div className="stat-lbl">Total estimado</div></div>}
        </div>
      )}

      {mapUrl && (
        <>
          <div className="map-frame">
            <iframe src={mapUrl} title="Mapa de ruta" allowFullScreen loading="lazy" />
          </div>
          <div className="map-btns">
            <a className="btn btn-sm" href={`https://maps.google.com/maps?saddr=${encodeURIComponent(origen)}&daddr=${encodeURIComponent(destino)}&dirflg=h`} target="_blank" rel="noreferrer">
              🗺️ Abrir en Google Maps
            </a>
          </div>
        </>
      )}

      {result && <div className="result-box">{result}</div>}
    </div>
  );
}
