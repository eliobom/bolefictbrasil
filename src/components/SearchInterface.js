import React, { useState, useMemo } from 'react';
import './SearchInterface.css';
import SearchBar from './SearchBar';
import SalesTable from './SalesTable';
import SalesDetail from './SalesDetail';

function SearchInterface({ sales }) {
  const [searchType, setSearchType] = useState('numero_ticket'); // numero_ticket, usuario_nombre, vendedor
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSale, setSelectedSale] = useState(null);
  const [sortOrder, setSortOrder] = useState('asc');

  // Filter and sort sales
  const filteredSales = useMemo(() => {
    let results = [...sales];

    // Apply filter based on search type
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      
      results = results.filter(sale => {
        switch (searchType) {
          case 'numero_ticket':
            return sale.numero_ticket && sale.numero_ticket.toLowerCase().includes(query);
          case 'usuario_nombre':
            return sale.usuario_nombre && sale.usuario_nombre.toLowerCase().includes(query);
          case 'vendedor':
            return sale.vendedor_nombre && sale.vendedor_nombre.toLowerCase().includes(query);
          default:
            return true;
        }
      });
    }

    // Sort results
    results.sort((a, b) => {
      let aVal, bVal;
      
      switch (searchType) {
        case 'numero_ticket':
          aVal = a.numero_ticket || '';
          bVal = b.numero_ticket || '';
          break;
        case 'usuario_nombre':
          aVal = a.usuario_nombre || '';
          bVal = b.usuario_nombre || '';
          break;
        case 'vendedor':
          aVal = a.vendedor_nombre || '';
          bVal = b.vendedor_nombre || '';
          break;
        default:
          aVal = a.numero_ticket || '';
          bVal = b.numero_ticket || '';
      }

      if (sortOrder === 'asc') {
        return aVal.localeCompare(bVal, 'es');
      } else {
        return bVal.localeCompare(aVal, 'es');
      }
    });

    return results;
  }, [sales, searchType, searchQuery, sortOrder]);

  const handleSelectSale = (sale) => {
    setSelectedSale(sale);
  };

  const handleCloseDetail = () => {
    setSelectedSale(null);
  };

  return (
    <div className="search-interface">
      <header className="header">
        <h1>🎟️ Búsqueda de Ventas de Rifas</h1>
        <p className="subtitle">Busca información de ventas de la A a la Z</p>
      </header>

      <div className="container">
        <SearchBar
          searchType={searchType}
          searchQuery={searchQuery}
          onSearchTypeChange={setSearchType}
          onSearchQueryChange={setSearchQuery}
          onSortOrderChange={setSortOrder}
          sortOrder={sortOrder}
          totalResults={filteredSales.length}
        />

        {selectedSale ? (
          <SalesDetail sale={selectedSale} onClose={handleCloseDetail} />
        ) : (
          <SalesTable
            sales={filteredSales}
            onSelectSale={handleSelectSale}
            searchType={searchType}
          />
        )}
      </div>
    </div>
  );
}

export default SearchInterface;
