# 🎟️ Interfaz de Búsqueda de Ventas de Rifas

Una aplicación web moderna para buscar y visualizar información de ventas de rifas de manera fácil y organizada.

## 🚀 Características

- **Búsqueda por Número de Venta**: Encuentra rápidamente cualquier venta por su número de ticket
- **Búsqueda por Nombre del Cliente**: Busca todas las compras de un cliente específico
- **Búsqueda por Vendedor**: Filtra ventas por vendedor (guada@gmail.com, gabriela@gmail.com, lau@gmail.com)
- **Ordenamiento A-Z / Z-A**: Ordena los resultados alfabéticamente en ambas direcciones
- **Vista Detallada**: Visualiza toda la información de una venta en un modal completo
- **Interfaz Responsiva**: Funciona perfectamente en dispositivos móviles y de escritorio
- **Diseño Moderno**: Interfaz hermosa con gradientes y animaciones suaves

## 📋 Información Disponible

Cada venta contiene:
- Número de venta (ticket)
- Información del cliente (nombre, teléfono, email)
- Información del vendedor
- Números comprados
- Cantidad de tickets
- Valor total y ganancias
- Método y estado de pago
- Información de la rifa (nombre, lotería, zona, modalidad)
- Fechas de venta y rifa
- Imagen de la rifa

## 🛠️ Instalación

1. **Instalar dependencias**:
```bash
npm install
```

2. **Procesar datos SQL** (si necesitas actualizar los datos):
```bash
node parse_sales.js
```

3. **Iniciar la aplicación**:
```bash
npm start
```

La aplicación se abrirá en `http://localhost:3000`

## 📁 Estructura del Proyecto

```
bole/
├── src/
│   ├── components/
│   │   ├── SearchInterface.js      # Componente principal
│   │   ├── SearchBar.js            # Barra de búsqueda
│   │   ├── SalesTable.js           # Tabla de resultados
│   │   ├── SalesDetail.js          # Modal de detalles
│   │   └── *.css                   # Estilos de componentes
│   ├── data/
│   │   └── sales_data.json         # Datos de ventas
│   ├── App.js
│   ├── App.css
│   └── index.js
├── public/
│   └── index.html
├── parse_sales.js                  # Script para procesar SQL
├── package.json
└── README.md
```

## 🔍 Cómo Usar

1. **Selecciona el tipo de búsqueda**: Elige entre número de venta, nombre del cliente o vendedor
2. **Escribe tu búsqueda**: Ingresa el término que deseas buscar
3. **Ordena los resultados**: Usa los botones A-Z o Z-A para ordenar
4. **Ver detalles**: Haz clic en el botón "Ver" para ver toda la información de una venta
5. **Limpiar búsqueda**: Haz clic en la X para limpiar el campo de búsqueda

## 🎨 Tecnologías Utilizadas

- **React 18**: Framework de interfaz de usuario
- **CSS3**: Estilos modernos con gradientes y animaciones
- **JavaScript ES6+**: Lógica de la aplicación
- **Node.js**: Para procesar archivos SQL

## 📊 Datos

Los datos se cargan desde archivos SQL de tres vendedores:
- `guada@gmail.com.sql`
- `gabriela@gmail.com.sql`
- `lau@gmail.com.sql`

Total de registros: 152 ventas

## 🚀 Despliegue

Para crear una versión optimizada para producción:

```bash
npm run build
```

Los archivos compilados estarán en la carpeta `build/`

## 📝 Notas

- La búsqueda es **case-insensitive** (no importa mayúsculas/minúsculas)
- Los resultados se actualizan en tiempo real mientras escribes
- Todos los datos se cargan en el navegador para búsquedas rápidas
- La aplicación es completamente funcional sin conexión a internet (excepto para cargar imágenes)

## 👨‍💻 Desarrollo

Para modificar la aplicación:

1. Los componentes están en `src/components/`
2. Los estilos están en archivos `.css` junto a cada componente
3. Los datos están en `src/data/sales_data.json`

## 📞 Soporte

Si necesitas actualizar los datos, ejecuta:
```bash
node parse_sales.js
```

Esto procesará los archivos SQL y actualizará `sales_data.json`
# bolefictbrasil
