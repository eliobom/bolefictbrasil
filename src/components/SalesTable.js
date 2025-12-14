import React from 'react';
import './SalesTable.css';

function SalesTable({ sales, onSelectSale, searchType }) {
  if (sales.length === 0) {
    return (
      <div className="no-results">
        <div className="no-results-icon">🔍</div>
        <h2>No se encontraron resultados</h2>
        <p>Intenta con otro término de búsqueda</p>
      </div>
    );
  }

  return (
    <div className="sales-table-container">
      <div className="table-wrapper">
        <table className="sales-table">
          <thead>
            <tr>
              <th>Número de Venta</th>
              <th>Cliente</th>
              <th>Vendedor</th>
              <th>Teléfono</th>
              <th>Valor</th>
              <th>Fecha</th>
              <th>Estado</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((sale) => (
              <tr key={sale.id} className="sale-row">
                <td className="numero-ticket">
                  <span className="ticket-badge">{sale.numero_ticket}</span>
                </td>
                <td className="usuario-nombre">{sale.usuario_nombre}</td>
                <td className="vendedor-nombre">{sale.vendedor_nombre}</td>
                <td className="usuario-telefono">{sale.usuario_telefono || '-'}</td>
                <td className="valor-total">${sale.valor_total}</td>
                <td className="fecha-venta">
                  {formatDate(sale.fecha_venta)}
                </td>
                <td className="estado-pago">
                  <span className={`status-badge status-${sale.estado_pago}`}>
                    {sale.estado_pago}
                  </span>
                </td>
                <td className="action-cell">
                  <button
                    className="view-btn"
                    onClick={() => onSelectSale(sale)}
                    title="Ver detalles"
                  >
                    👁️ Ver
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function formatDate(dateString) {
  if (!dateString) return '-';
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  } catch {
    return dateString;
  }
}

export default SalesTable;
