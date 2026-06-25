import { useState, useEffect } from "react";
import { getHistorial, deleteRoute, clearHistorial } from "../utils/historial";

export default function Historial() {
  const [hist, setHist] = useState([]);

  useEffect(() => { setHist(getHistorial()); }, []);

  function eliminar(id) {
    deleteRoute(id);
    setHist(getHistorial());
  }

  function limpiar() {
    if (window.confirm("¿Eliminar todo el historial?")) {
      clearHistorial();
      setHist([]);
    }
  }

  const totalMillas     = hist.reduce((a,r) => a + (parseInt(r.millas)      || 0), 0);
  const totalPeajes     = hist.reduce((a,r) => a + (parseInt(r.peajes)      || 0), 0);
  const totalCombust    = hist.reduce((a,r) => a + (parseInt(r.combustible) || 0), 0);
  const totalGasto      = totalPeajes + totalCombust;

  return (
    <div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}}>
        <span style={{fontSize:15,fontWeight:600}}>📋 Historial de rutas</span>
        {hist.length > 0 && (
          <button className="btn btn-sm btn-danger" onClick={limpiar}>🗑️ Limpiar todo</button>
        )}
      </div>

      {hist.length > 0 && (
        <div className="stat-grid">
          <div className="stat-card"><div className="stat-val">{hist.length}</div><div className="stat-lbl">Rutas</div></div>
          <div className="stat-card"><div className="stat-val">{totalMillas.toLocaleString()}</div><div className="stat-lbl">Millas total</div></div>
          <div className="stat-card"><div className="stat-val">${totalPeajes.toLocaleString()}</div><div className="stat-lbl">Peajes total</div></div>
          <div className="stat-card"><div className="stat-val">${totalCombust.toLocaleString()}</div><div className="stat-lbl">Combustible</div></div>
          <div className="stat-card highlight"><div className="stat-val accent">${totalGasto.toLocaleString()}</div><div className="stat-lbl">Gasto total</div></div>
        </div>
      )}

      {hist.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <p>No hay rutas guardadas.</p>
          <p style={{marginTop:6,fontSize:12}}>Calcula una ruta para verla aquí.</p>
        </div>
      ) : (
        <div className="hist-list">
          {hist.map(r => (
            <div key={r.id} className="hist-item">
              <div className="hist-top">
                <span className="hist-route">🚛 {r.origen} → {r.destino}</span>
                <span className="hist-date">{r.fecha}</span>
              </div>
              <div className="hist-stats">
                {r.millas      && <span className="hist-stat"><strong>{r.millas.toLocaleString()}</strong> mi</span>}
                {r.horas       && <span className="hist-stat"><strong>{r.horas}h</strong> manejo</span>}
                {r.peajes      && <span className="hist-stat">Peajes: <strong>${r.peajes}</strong></span>}
                {r.combustible && <span className="hist-stat">Combust.: <strong>${r.combustible}</strong></span>}
                {r.total       && <span className="hist-stat" style={{color:"var(--accent)"}}>Total: <strong>${r.total}</strong></span>}
              </div>
              <div className="hist-actions">
                <a
                  className="btn btn-sm"
                  href={`https://maps.google.com/maps?saddr=${encodeURIComponent(r.origen)}&daddr=${encodeURIComponent(r.destino)}&dirflg=h`}
                  target="_blank"
                  rel="noreferrer"
                >
                  🗺️ Ver ruta
                </a>
                <button className="btn btn-sm btn-danger" onClick={() => eliminar(r.id)}>🗑️</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
