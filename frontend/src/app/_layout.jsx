import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ProveedorCarrito } from '../contexto/ContextoCarrito';

export default function Navegacion() {
  return (
    <SafeAreaProvider>
      <ProveedorCarrito>
        <Stack screenOptions={{
          headerStyle: { backgroundColor: '#351B1A' },
          headerTintColor: '#F8F1E5',
          headerTitleStyle: { fontWeight: '700' },
        }}>
          <Stack.Screen name="index" options={{ title: 'Vinoteca López & Torps' }} />
          <Stack.Screen name="detalle/[id]" options={{ title: 'Detalle del vino' }} />
          <Stack.Screen name="carrito" options={{ title: 'Carrito y pago' }} />
        </Stack>
      </ProveedorCarrito>
    </SafeAreaProvider>
  );
}
