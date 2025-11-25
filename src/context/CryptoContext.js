import React, { createContext, useContext, useState, useEffect, useReducer } from 'react';
import axios from 'axios';

// 1. Inicialización del Contexto
const CryptoContext = createContext();

// URL de la API de ejemplo
const COINGECKO_API = 'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10';

// 2. Reducer (implementa la lógica de estado siguiendo patrones de Redux)
const cryptoReducer = (state, action) => {
    switch (action.type) {
        case 'FETCH_SUCCESS':
            return {
                ...state,
                loading: false,
                data: action.payload,
                error: null,
            };
        case 'FETCH_ERROR':
            return {
                ...state,
                loading: false,
                error: action.payload,
            };
        case 'SET_LOADING':
            return {
                ...state,
                loading: true,
            };
        default:
            return state;
    }
};

// 3. Proveedor del Contexto
export const CryptoProvider = ({ children }) => {
    const [state, dispatch] = useReducer(cryptoReducer, {
        loading: true,
        data: [],
        error: null,
    });

    // Función que maneja la obtención de datos
    const fetchCryptoData = async () => {
        dispatch({ type: 'SET_LOADING' });
        try {
            const response = await axios.get(COINGECKO_API);
            dispatch({ type: 'FETCH_SUCCESS', payload: response.data });
        } catch (err) {
            dispatch({ type: 'FETCH_ERROR', payload: 'Error al cargar los datos de las criptomonedas.' });
        }
    };

    useEffect(() => {
        fetchCryptoData();
    }, []); // Se ejecuta solo al montar el componente

    // Valores que serán accesibles desde cualquier componente hijo
    return (
        <CryptoContext.Provider value={{
            cryptoData: state.data,
            loading: state.loading,
            error: state.error,
            refetch: fetchCryptoData // Permite recargar datos
        }}>
            {children}
        </CryptoContext.Provider>
    );
};

// Hook personalizado para consumir el contexto fácilmente
export const useCrypto = () => useContext(CryptoContext);