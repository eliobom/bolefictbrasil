# 📖 Instrucciones de Uso - Interfaz de Búsqueda de Ventas

## 🎯 ¿Qué es esta aplicación?

Una interfaz web moderna que te permite buscar y visualizar toda la información de las ventas de rifas de manera fácil y organizada. Puedes buscar por:

- **Número de venta** (ej: KE74UA2KLE)
- **Nombre del cliente** (ej: Jhon Murillo)
- **Vendedor** (guada@gmail.com, gabriela@gmail.com, lau@gmail.com)

## 🚀 Cómo Iniciar

### Opción 1: Iniciar el servidor de desarrollo

```bash
cd /Users/eliantlm/Documents/bole
npm start
```

Luego abre tu navegador en: **http://localhost:3001**

### Opción 2: Crear una versión para producción

```bash
cd /Users/eliantlm/Documents/bole
npm run build
```

Esto creará una carpeta `build/` con la aplicación optimizada lista para desplegar.

## 🔍 Cómo Usar la Interfaz

### 1. Seleccionar tipo de búsqueda
En la parte superior, verás un menú desplegable con tres opciones:
- 📋 **Número de Venta**: Busca por el código del ticket
- 👤 **Nombre del Cliente**: Busca por el nombre de quien compró
- 💼 **Vendedor**: Busca por el email del vendedor

### 2. Escribir tu búsqueda
Escribe en el campo de entrada lo que deseas buscar. La búsqueda es:
- **En tiempo real**: Los resultados se actualizan mientras escribes
- **Sin importar mayúsculas/minúsculas**: "juan" encuentra "Juan" y "JUAN"
- **Parcial**: "Jhon" encuentra "Jhon Murillo"

### 3. Ordenar resultados
Usa los botones en la esquina derecha:
- **↑ A-Z**: Ordena alfabéticamente de la A a la Z
- **↓ Z-A**: Ordena alfabéticamente de la Z a la A

### 4. Ver detalles completos
Haz clic en el botón **👁️ Ver** en cualquier fila para abrir un modal con toda la información:
- Datos del cliente
- Datos de la venta
- Información de la rifa
- Detalles financieros
- Fechas importantes
- Imagen de la rifa

### 5. Limpiar búsqueda
Haz clic en la **X** dentro del campo de búsqueda para borrar todo y empezar de nuevo.

## 📊 Información Disponible en Cada Venta

Cuando ves los detalles de una venta, encontrarás:

### 👤 Información del Cliente
- Nombre completo
- Teléfono
- Email

### 💼 Información de la Venta
- Vendedor
- Número de venta (ticket)
- Cantidad de tickets comprados
- Números que compró

### 🎟️ Información de la Rifa
- Nombre de la rifa
- Lotería
- Zona
- Modalidad
- Fecha de la rifa

### 💰 Información Financiera
- Valor total
- Venta total
- Venta neta
- Ganancias del vendedor
- Método de pago
- Estado de pago

### 📅 Fechas
- Fecha y hora de venta
- Fecha de registro
- Fecha de la rifa

### 🖼️ Imagen
- Foto de la rifa

## 💡 Ejemplos de Búsqueda

### Buscar por Número de Venta
1. Selecciona "📋 Número de Venta"
2. Escribe: `KE74UA2KLE`
3. Verás la venta exacta de ese ticket

### Buscar por Cliente
1. Selecciona "👤 Nombre del Cliente"
2. Escribe: `Jhon`
3. Verás todas las compras de clientes con "Jhon" en el nombre

### Buscar por Vendedor
1. Selecciona "💼 Vendedor"
2. Escribe: `guada`
3. Verás todas las ventas del vendedor guada@gmail.com

## 🔄 Actualizar Datos

Si necesitas agregar nuevas ventas desde los archivos SQL:

```bash
cd /Users/eliantlm/Documents/bole
node parse_sales.js
```

Esto procesará los archivos `.sql` y actualizará los datos en la aplicación.

## 📱 Dispositivos

La interfaz funciona perfectamente en:
- 💻 Computadoras de escritorio
- 📱 Tablets
- 📲 Teléfonos móviles

## ⚙️ Requisitos Técnicos

- Node.js 14 o superior
- npm o yarn
- Navegador web moderno (Chrome, Firefox, Safari, Edge)

## 🆘 Solución de Problemas

### El servidor no inicia
```bash
# Verifica si hay algo en el puerto 3001
lsof -i :3001

# Si hay algo, mata el proceso
kill -9 <PID>

# Intenta de nuevo
npm start
```

### No veo los datos
1. Verifica que `src/data/sales_data.json` existe
2. Si no existe, ejecuta: `node parse_sales.js`
3. Recarga la página en el navegador

### Los estilos no se ven bien
1. Limpia el caché del navegador (Ctrl+Shift+Delete)
2. Recarga la página (Ctrl+R o Cmd+R)

## 📞 Datos Disponibles

Total de registros: **152 ventas**

Distribuidas entre:
- **guada@gmail.com**: Múltiples ventas
- **gabriela@gmail.com**: Múltiples ventas (incluye primer registro)
- **lau@gmail.com**: Múltiples ventas

## 🎨 Características de Diseño

- ✨ Interfaz moderna con gradientes
- 🎯 Búsqueda en tiempo real
- 📊 Tabla responsiva
- 🎭 Modal detallado con toda la información
- ⚡ Carga rápida de datos
- 🌈 Colores atractivos y profesionales
- 📱 Completamente responsiva

## 📝 Notas Importantes

- Los datos se cargan en el navegador para búsquedas instantáneas
- No necesitas conexión a internet después de cargar la página (excepto para imágenes)
- La búsqueda es sensible al contexto pero no a mayúsculas/minúsculas
- Puedes dejar el servidor corriendo en background mientras trabajas

¡Disfruta buscando tus ventas! 🎉
