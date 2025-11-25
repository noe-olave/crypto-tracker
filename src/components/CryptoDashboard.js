import React from 'react';
import { useCrypto } from '../context/CryptoContext';

// Uso de React.memo para optimización (sugerido en la descripción del proyecto)
const CryptoDashboard = React.memo(() => {
    const { cryptoData, loading, error, refetch } = useCrypto();

    if (loading) {
        return <p>Cargando datos del mercado en tiempo real...</p>;
    }

    if (error) {
        return (
            <div>
                <p style={{ color: 'red' }}>Error: {error}</p>
                <button onClick={refetch}>Intentar recargar</button>
            </div>
        );
    }

    return (
        <div>
            <h2>Top 10 Criptomonedas</h2>
            <table>
                <thead>
                <tr>
                    <th>#</th>
                    <th>Nombre</th>
                    <th>Precio (USD)</th>
                    <th>Capitalización</th>
                </tr>
                </thead>
                <tbody>
                {cryptoData.map((crypto) => (
                    <tr key={crypto.id}>
                        <td>{crypto.market_cap_rank}</td>
                        <td>{crypto.name}</td>
                        <td><!--MATHFORMULA0-->{crypto.market_cap.toLocaleString()}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}, (prevProps, nextProps) => {
    // Lógica para evitar re-render si las props no cambian (ejemplo de optimización)
    return JSON.stringify(prevProps) === JSON.stringify(nextProps);
});

export default CryptoDashboard;