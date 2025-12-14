import React from 'react';
import './SearchBar.css';

function SearchBar({
  searchType,
  searchQuery,
  onSearchTypeChange,
  onSearchQueryChange,
  onSortOrderChange,
  sortOrder,
  totalResults
}) {
  return (
    <div className="search-bar-container">
      <div className="search-bar">
        <div className="search-controls">
          <div className="search-type-selector">
            <label htmlFor="search-type">Buscar por:</label>
            <select
              id="search-type"
              value={searchType}
              onChange={(e) => onSearchTypeChange(e.target.value)}
              className="type-select"
            >
              <option value="numero_ticket">📋 Número de Venta</option>
              <option value="usuario_nombre">👤 Nombre del Cliente</option>
              <option value="vendedor">💼 Vendedor</option>
            </select>
          </div>

          <div className="search-input-wrapper">
            <input
              type="text"
              placeholder={getPlaceholder(searchType)}
              value={searchQuery}
              onChange={(e) => onSearchQueryChange(e.target.value)}
              className="search-input"
              autoFocus
            />
            {searchQuery && (
              <button
                className="clear-btn"
                onClick={() => onSearchQueryChange('')}
                title="Limpiar búsqueda"
              >
                ✕
              </button>
            )}
          </div>

          <div className="sort-controls">
            <button
              className={`sort-btn ${sortOrder === 'asc' ? 'active' : ''}`}
              onClick={() => onSortOrderChange('asc')}
              title="Orden ascendente (A-Z)"
            >
              ↑ A-Z
            </button>
            <button
              className={`sort-btn ${sortOrder === 'desc' ? 'active' : ''}`}
              onClick={() => onSortOrderChange('desc')}
              title="Orden descendente (Z-A)"
            >
              ↓ Z-A
            </button>
          </div>
        </div>

        <div className="search-info">
          <span className="result-count">
            {totalResults} resultado{totalResults !== 1 ? 's' : ''}
          </span>
        </div>
      </div>
    </div>
  );
}

function getPlaceholder(searchType) {
  switch (searchType) {
    case 'numero_ticket':
      return 'Ej: KE74UA2KLE';
    case 'usuario_nombre':
      return 'Ej: Jhon Murillo';
    case 'vendedor':
      return 'Ej: guada@gmail.com';
    default:
      return 'Escribe para buscar...';
  }
}

export default SearchBar;
