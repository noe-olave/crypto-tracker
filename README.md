🚀 Overview

Crypto-Tracker es un dashboard interactivo para visualizar métricas clave de criptomonedas en tiempo real. Este proyecto se centra en demostrar patrones avanzados de desarrollo Frontend, especialmente el manejo eficiente del estado y el consumo de datos externos de forma optimizada.

🛠️ Technical Stack


    Frontend Library: React.js (Hooks, Funcional Components)

    State Management: React Context API con useReducer (simulando Redux, pero de forma nativa)

    Data Fetching: Axios (para el consumo de la API de CoinGecko)

    Visualización: Chart.js (para la renderización de gráficos históricos)


🏗️ Architecture & Key Features


    Gestión Centralizada del Estado: Todos los datos de las criptomonedas (cargas, errores, datos históricos) se manejan desde un proveedor (CryptoContext), eliminando el prop drilling y facilitando el mantenimiento.

    Rendimiento (Memoization): Uso de React.memo en componentes de alto costo de renderizado (como los gráficos) para evitar actualizaciones innecesarias, demostrando conocimiento en optimización de React.

    Consumo de API Externa: Implementación de hooks para gestionar el ciclo de vida del data fetching, asegurando manejo de estados de carga (loading) y errores.

    Diseño Modular: La aplicación se construye a partir de componentes funcionales pequeños y reutilizables.


⚡ Quick Start

# Instalar dependencias
npm install 
# Levantar el servidor de desarrollo
npm start

