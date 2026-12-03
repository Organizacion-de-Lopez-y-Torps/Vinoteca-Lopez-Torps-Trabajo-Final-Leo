import { useContext, useEffect, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ContextoCarrito } from '../../contexto/ContextoCarrito';
import { consultarApi, mostrarPrecio } from '../../configuracion/api';
import { estilos } from '../../estilos/estilos';
import Boton from '../../componentes/Boton';

export default function Detalle() {
  const { id } = useLocalSearchParams();
  const navegacion = useRouter();
  const { agregarProducto } = useContext(ContextoCarrito);
  const [producto, actualizarProducto] = useState(null);
  const [cargando, cambiarCarga] = useState(true);
  const [error, cambiarError] = useState('');

  useEffect(() => {
    let activo = true;

    consultarApi(`/productos/${id}`)
      .then((datos) => {
        if (activo) actualizarProducto(datos);
      })
      .catch((problema) => {
        if (activo) cambiarError(problema.message);
      })
      .finally(() => {
        if (activo) cambiarCarga(false);
      });

    return () => { activo = false; };
  }, [id]);

  if (cargando) {
    return <SafeAreaView style={estilos.centrado}><ActivityIndicator size="large" color="#782E47" /></SafeAreaView>;
  }

  if (error || !producto) {
    return <SafeAreaView style={estilos.centrado}><Text style={estilos.error}>{error || 'Vino no encontrado.'}</Text></SafeAreaView>;
  }

  return (
    <SafeAreaView style={estilos.pantalla} edges={['left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={estilos.contenido}>
        <Image source={{ uri: producto.imagen }} style={estilos.imagenDetalle} />
        <Text style={estilos.etiqueta}>{producto.categoria}</Text>
        <Text style={estilos.titulo}>{producto.nombre}</Text>
        <Text style={estilos.precio}>{mostrarPrecio(producto.precio)}</Text>
        <Text style={estilos.texto}>{producto.descripcion}</Text>
        <Text style={estilos.texto}>Stock: {producto.stock}</Text>
        <Boton titulo="Agregar al carrito" deshabilitado={producto.stock < 1} alPresionar={() => agregarProducto(producto)} />
        <Boton titulo="Ir al carrito" secundario alPresionar={() => navegacion.push('/carrito')} />
      </ScrollView>
    </SafeAreaView>
  );
}
