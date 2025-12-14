import React, { useState } from 'react';
import './SalesTable.css';

function SalesTable({ sales, onSelectSale, searchType }) {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const handleHeaderClick = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getSortedSales = () => {
    if (!sortConfig.key) return sales;

    const sorted = [...sales].sort((a, b) => {
      let aValue = a[sortConfig.key];
      let bValue = b[sortConfig.key];

      // Manejo especial para campos numéricos
      if (sortConfig.key === 'valor_total') {
        aValue = parseFloat(aValue) || 0;
        bValue = parseFloat(bValue) || 0;
        return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
      }

      // Manejo especial para fechas
      if (sortConfig.key === 'fecha_venta') {
        aValue = new Date(aValue).getTime();
        bValue = new Date(bValue).getTime();
        return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
      }

      // Comparación de strings (A-Z, Z-A)
      aValue = String(aValue || '').toLowerCase();
      bValue = String(bValue || '').toLowerCase();
      
      if (sortConfig.direction === 'asc') {
        return aValue.localeCompare(bValue, 'es');
      } else {
        return bValue.localeCompare(aValue, 'es');
      }
    });

    return sorted;
  };

  const getSortIndicator = (key) => {
    if (sortConfig.key !== key) return '';
    return sortConfig.direction === 'asc' ? ' ↑' : ' ↓';
  };

  const sortedSales = getSortedSales();

  if (sortedSales.length === 0) {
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
              <th onClick={() => handleHeaderClick('numero_ticket')} className="sortable-header">
                Número de Venta{getSortIndicator('numero_ticket')}
              </th>
              <th onClick={() => handleHeaderClick('usuario_nombre')} className="sortable-header">
                Cliente{getSortIndicator('usuario_nombre')}
              </th>
              <th onClick={() => handleHeaderClick('vendedor_nombre')} className="sortable-header">
                Vendedor{getSortIndicator('vendedor_nombre')}
              </th>
              <th onClick={() => handleHeaderClick('usuario_telefono')} className="sortable-header">
                Teléfono{getSortIndicator('usuario_telefono')}
              </th>
              <th onClick={() => handleHeaderClick('valor_total')} className="sortable-header">
                Valor{getSortIndicator('valor_total')}
              </th>
              <th onClick={() => handleHeaderClick('fecha_venta')} className="sortable-header">
                Fecha{getSortIndicator('fecha_venta')}
              </th>
              <th onClick={() => handleHeaderClick('estado_pago')} className="sortable-header">
                Estado{getSortIndicator('estado_pago')}
              </th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            {sortedSales.map((sale) => (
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
