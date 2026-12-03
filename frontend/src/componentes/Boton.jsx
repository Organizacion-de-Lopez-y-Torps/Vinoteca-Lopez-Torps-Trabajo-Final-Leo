import { Pressable, Text } from 'react-native';
import { estilos } from '../estilos/estilos';

export default function Boton({ titulo, alPresionar, secundario = false, deshabilitado = false }) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={deshabilitado}
      onPress={alPresionar}
      style={({ pressed }) => [
        estilos.boton,
        secundario && estilos.botonSecundario,
        deshabilitado && estilos.botonDeshabilitado,
        pressed && estilos.presionado,
      ]}
    >
      <Text style={[estilos.textoBoton, secundario && estilos.textoBotonSecundario]}>{titulo}</Text>
    </Pressable>
  );
}
