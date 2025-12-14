import React from 'react';
import './SalesDetail.css';

function SalesDetail({ sale, onClose }) {
  const formatDate = (dateString) => {
    if (!dateString) return '-';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return dateString;
    }
  };

  const formatArray = (arr) => {
    if (Array.isArray(arr)) {
      return arr.join(', ');
    }
    return arr || '-';
  };

  return (
    <div className="sales-detail-overlay" onClick={onClose}>
      <div className="sales-detail-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>✕</button>

        <div className="detail-header">
          <div className="detail-title">
            <h2>Detalles de la Venta</h2>
            <span className="ticket-number">{sale.numero_ticket}</span>
          </div>
          <span className={`status-badge status-${sale.estado_pago}`}>
            {sale.estado_pago}
          </span>
        </div>

        <div className="detail-content">
          {/* Información del Cliente */}
          <section className="detail-section">
            <h3>👤 Información del Cliente</h3>
            <div className="detail-grid">
              <div className="detail-item">
                <label>Nombre</label>
                <p>{sale.usuario_nombre}</p>
              </div>
              <div className="detail-item">
                <label>Teléfono</label>
                <p>{sale.usuario_telefono || '-'}</p>
              </div>
              <div className="detail-item">
                <label>Email</label>
                <p>{sale.usuario_email || '-'}</p>
              </div>
            </div>
          </section>

          {/* Información de la Venta */}
          <section className="detail-section">
            <h3>💼 Información de la Venta</h3>
            <div className="detail-grid">
              <div className="detail-item">
                <label>Vendedor</label>
                <p>{sale.vendedor_nombre}</p>
              </div>
              <div className="detail-item">
                <label>Número de Venta</label>
                <p className="highlight">{sale.numero_ticket}</p>
              </div>
              <div className="detail-item">
                <label>Cantidad de Tickets</label>
                <p>{sale.cantidad_tickets}</p>
              </div>
              <div className="detail-item">
                <label>Números Comprados</label>
                <p className="numbers">{formatArray(sale.numeros_comprados)}</p>
              </div>
            </div>
          </section>

          {/* Información de la Rifa */}
          <section className="detail-section">
            <h3>🎟️ Información de la Rifa</h3>
            <div className="detail-grid">
              <div className="detail-item">
                <label>Nombre de la Rifa</label>
                <p>{sale.nombre_rifa}</p>
              </div>
              <div className="detail-item">
                <label>Lotería</label>
                <p>{sale.loteria}</p>
              </div>
              <div className="detail-item">
                <label>Zona</label>
                <p>{sale.zona}</p>
              </div>
              <div className="detail-item">
                <label>Modalidad</label>
                <p>{sale.modalidad}</p>
              </div>
              <div className="detail-item">
                <label>Fecha de la Rifa</label>
                <p>{formatDate(sale.fecha_rifa)}</p>
              </div>
            </div>
          </section>

          {/* Información Financiera */}
          <section className="detail-section">
            <h3>💰 Información Financiera</h3>
            <div className="detail-grid">
              <div className="detail-item">
                <label>Valor Total</label>
                <p className="amount">${sale.valor_total}</p>
              </div>
              <div className="detail-item">
                <label>Venta Total</label>
                <p className="amount">${sale.venta_total}</p>
              </div>
              <div className="detail-item">
                <label>Venta Neta</label>
                <p className="amount">${sale.venta_neta}</p>
              </div>
              <div className="detail-item">
                <label>Ganancias del Vendedor</label>
                <p className="amount profit">${sale.ganancias_vendedor}</p>
              </div>
              <div className="detail-item">
                <label>Método de Pago</label>
                <p>{sale.metodo_pago}</p>
              </div>
              <div className="detail-item">
                <label>Estado de Pago</label>
                <p>{sale.estado_pago}</p>
              </div>
            </div>
          </section>

          {/* Fechas */}
          <section className="detail-section">
            <h3>📅 Fechas</h3>
            <div className="detail-grid">
              <div className="detail-item">
                <label>Fecha de Venta</label>
                <p>{formatDate(sale.fecha_venta)}</p>
              </div>
              <div className="detail-item">
                <label>Fecha de Registro</label>
                <p>{formatDate(sale.created_at)}</p>
              </div>
              <div className="detail-item">
                <label>Fecha</label>
                <p>{sale.fecha || '-'}</p>
              </div>
            </div>
          </section>

          {/* Imagen de la Rifa */}
          {sale.foto_url && (
            <section className="detail-section">
              <h3>🖼️ Imagen de la Rifa</h3>
              <div className="image-container">
                <img src={sale.foto_url} alt={sale.nombre_rifa} />
              </div>
            </section>
          )}
        </div>

        <div className="detail-footer">
          <button className="close-detail-btn" onClick={onClose}>
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}

export default SalesDetail;
