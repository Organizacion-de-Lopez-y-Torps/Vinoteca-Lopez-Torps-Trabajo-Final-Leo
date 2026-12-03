import Constants from 'expo-constants';
import { Platform } from 'react-native';

const equipo = Constants.expoConfig?.hostUri?.split(':')[0] || 'localhost';
const servidorLocal = Platform.OS === 'web' ? 'localhost' : equipo;
const baseApi = process.env.EXPO_PUBLIC_API_URL || (__DEV__ ? `http://${servidorLocal}:3001` : '/api');

export function mostrarPrecio(precio) {
  return `$ ${precio.toLocaleString('es-AR')}`;
}

export async function consultarApi(ruta, pedido) {
  const opciones = pedido
    ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(pedido) }
    : {};
  let respuesta;
  try {
    respuesta = await fetch(`${baseApi}${ruta}`, opciones);
  } catch {
    throw new Error('No se pudo conectar con la tienda.');
  }
  const datos = await respuesta.json().catch(() => null);
  if (!respuesta.ok) throw new Error(datos?.detail || 'No se pudo completar la operación.');
  return datos;
}
