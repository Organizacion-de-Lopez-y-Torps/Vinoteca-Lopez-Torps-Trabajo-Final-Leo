import { Image, Pressable, Text, View } from 'react-native';
import { mostrarPrecio } from '../configuracion/api';
import { estilos } from '../estilos/estilos';

export default function Producto({ producto, alPresionar }) {
  return (
    <Pressable style={estilos.tarjetaProducto} onPress={alPresionar} accessibilityRole="button">
      <Image source={{ uri: producto.imagen }} style={estilos.imagenCatalogo} />
      <View style={estilos.flexible}>
        <Text style={estilos.etiqueta}>{producto.categoria}</Text>
        <Text style={estilos.subtitulo}>{producto.nombre}</Text>
        <Text style={estilos.precio}>{mostrarPrecio(producto.precio)}</Text>
      </View>
    </Pressable>
  );
}
