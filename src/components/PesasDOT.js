import { useState } from "react";
import { useClaude } from "../hooks/useClaude";

export default function PesasDOT() {
  const [ruta,   setRuta]   = useState("");
  const [mapUrl, setMapUrl] = useState("");
  const { ask, loading, result } = useClaude();

  async function buscar() {
    if (!ruta) { alert("Ingresa una ruta o estado."); return; }
    setMapUrl(`https://maps.google.com/maps?q=${encodeURIComponent("weigh station DOT inspection " + ruta)}&output=embed&hl=es`);
    await ask(`Eres experto en regulaciones DOT para camioneros en EE.UU.
Busca pesas de inspección DOT en: ${ruta}
Camión: 5 ejes, dry van, 80,000 lb GVW.

Responde en español:

⚖️ PESAS Y ESTACIONES DE INSPECCIÓN DOT:
Para cada pesa:
- Ubicación (milla marker / exit number)
- Dirección (norte/sur/este/oeste)
- Horario típico
- Tipo: estatal, federal, puerto de entrada

🚛 LÍMITES DE PESO LEGAL (recordatorio):
- GVW máximo: 80,000 lb
- Eje delantero: 12,000 lb
- Tándem trasero: 34,000 lb
- Restricciones especiales en esa ruta

⚠️ CONSEJOS DOT PARA ESA RUTA:
- Estados con inspección más estricta
- Pre-Pass / EZ-Pass aplicable
- Puertos de entrada a considerar
- Tiempos de espera típicos`);
  }

  return (
    <div>
      <div className="card">
        <div className="card-title">⚖️ Pesas e inspecciones DOT</div>

        <div className="dot-legend">
          <div className="dot-item"><span className="dot" style={{background:"#ef4444"}}></span> Alta actividad</div>
          <div className="dot-item"><span className="dot" style={{background:"#3b82f6"}}></span> Estatal</div>
          <div className="dot-item"><span className="dot" style={{background:"#22c55e"}}></span> Puerto entrada</div>
        </div>

        <div className="field-group">
          <label className="field-label">Ruta o estado</label>
          <input type="text" value={ruta} onChange={e=>setRuta(e.target.value)} placeholder="I-95 Florida, I-75 Georgia..." />
        </div>
        <button className="btn btn-primary" onClick={buscar} disabled={loading}>
          {loading ? "⏳ Buscando..." : "🔍 Buscar pesas DOT"}
        </button>
      </div>

      <div className="card" style={{fontSize:13,lineHeight:1.7}}>
        <div className="card-title">📋 Límites legales — 5 ejes</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"8px"}}>
          <div>GVW máximo</div><div style={{textAlign:"right",fontWeight:700,color:"var(--accent)"}}>80,000 lb</div>
          <div>Eje delantero</div><div style={{textAlign:"right",fontWeight:700}}>12,000 lb</div>
          <div>Tándem trasero</div><div style={{textAlign:"right",fontWeight:700}}>34,000 lb</div>
          <div>Altura máx.</div><div style={{textAlign:"right",fontWeight:700}}>13'6"</div>
          <div>Longitud máx.</div><div style={{textAlign:"right",fontWeight:700}}>53 ft</div>
        </div>
      </div>

      {mapUrl && (
        <div className="map-frame">
          <iframe src={mapUrl} title="Mapa DOT" allowFullScreen loading="lazy" />
        </div>
      )}

      {result && <div className="result-box">{result}</div>}
    </div>
  );
}
