// Script to parse SQL files and extract sales data
const fs = require('fs');
const path = require('path');

function parseSQLFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  
  // Extract VALUES clause
  const valuesMatch = content.match(/VALUES\s*\((.*)\)/s);
  if (!valuesMatch) return [];

  const valuesStr = valuesMatch[1];
  
  // Split by ), ( to get individual records
  const records = valuesStr.split(/\),\s*\(/);
  
  const sales = [];
  
  records.forEach((record, index) => {
    // Clean up the record
    let cleanRecord = record.replace(/^\(/, '').replace(/\)$/, '');
    
    // Parse the values - this is a simplified parser
    // For production, you'd want a more robust SQL parser
    const parts = [];
    let current = '';
    let inString = false;
    let inArray = false;
    
    for (let i = 0; i < cleanRecord.length; i++) {
      const char = cleanRecord[i];
      
      if (char === "'" && (i === 0 || cleanRecord[i - 1] !== '\\')) {
        inString = !inString;
        current += char;
      } else if (char === '[' && !inString) {
        inArray = true;
        current += char;
      } else if (char === ']' && !inString) {
        inArray = false;
        current += char;
      } else if (char === ',' && !inString && !inArray) {
        parts.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }
    
    if (current.trim()) {
      parts.push(current.trim());
    }
    
    if (parts.length >= 26) {
      const sale = {
        id: cleanValue(parts[0]),
        rifa_id: cleanValue(parts[1]),
        vendedor_id: cleanValue(parts[2]),
        vendedor_nombre: cleanValue(parts[3]),
        usuario_nombre: cleanValue(parts[4]),
        usuario_telefono: cleanValue(parts[5]),
        usuario_email: cleanValue(parts[6]),
        numeros_comprados: cleanValue(parts[7]),
        cantidad_tickets: cleanValue(parts[8]),
        valor_total: cleanValue(parts[9]),
        metodo_pago: cleanValue(parts[10]),
        estado_pago: cleanValue(parts[11]),
        fecha_venta: cleanValue(parts[12]),
        created_at: cleanValue(parts[13]),
        venta_total: cleanValue(parts[14]),
        venta_neta: cleanValue(parts[15]),
        ganancias_vendedor: cleanValue(parts[16]),
        numero_ticket: cleanValue(parts[17]),
        nombre_rifa: cleanValue(parts[18]),
        foto_url: cleanValue(parts[19]),
        loteria: cleanValue(parts[20]),
        fecha: cleanValue(parts[21]),
        zona: cleanValue(parts[22]),
        modalidad: cleanValue(parts[23]),
        fecha_rifa: cleanValue(parts[24]),
        hora: cleanValue(parts[25])
      };
      
      sales.push(sale);
    }
  });
  
  return sales;
}

function cleanValue(value) {
  if (!value) return '';
  
  value = value.trim();
  
  // Remove quotes
  if (value.startsWith("'") && value.endsWith("'")) {
    value = value.slice(1, -1);
  }
  
  // Handle ARRAY values
  if (value.startsWith('ARRAY[') && value.endsWith(']')) {
    const arrayContent = value.slice(6, -1);
    return arrayContent.split(',').map(v => v.trim().replace(/'/g, ''));
  }
  
  // Handle null
  if (value === 'null') {
    return null;
  }
  
  return value;
}

// Parse all files
const files = [
  '/Users/eliantlm/Documents/bole/guada@gmail.com.sql',
  '/Users/eliantlm/Documents/bole/gabriela@gmail.com.sql',
  '/Users/eliantlm/Documents/bole/lau@gmail.com.sql'
];

let allSales = [];

files.forEach(file => {
  const sales = parseSQLFile(file);
  allSales = allSales.concat(sales);
});

// Write to JSON file
fs.writeFileSync(
  '/Users/eliantlm/Documents/bole/sales_data.json',
  JSON.stringify(allSales, null, 2)
);

console.log(`Parsed ${allSales.length} sales records`);
