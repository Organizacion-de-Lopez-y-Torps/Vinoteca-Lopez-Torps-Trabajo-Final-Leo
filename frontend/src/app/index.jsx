import { useContext, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ContextoCarrito } from '../contexto/ContextoCarrito';
import { consultarApi } from '../configuracion/api';
import { estilos } from '../estilos/estilos';
import Producto from '../componentes/Producto';
import Boton from '../componentes/Boton';

export default function Catalogo() {
  const navegacion = useRouter();
  const { cantidadTotal } = useContext(ContextoCarrito);
  const [productos, actualizarProductos] = useState([]);
  const [categoria, cambiarCategoria] = useState('Todos');
  const [cargando, cambiarCarga] = useState(true);
  const [error, cambiarError] = useState('');

  useEffect(() => {
    let activo = true;

    consultarApi('/productos')
      .then((datos) => {
        if (activo) actualizarProductos(datos);
      })
      .catch((problema) => {
        if (activo) cambiarError(problema.message);
      })
      .finally(() => {
        if (activo) cambiarCarga(false);
      });

    return () => { activo = false; };
  }, []);

  const categorias = ['Todos', ...new Set(productos.map((producto) => producto.categoria))];
  const filtrados = categoria === 'Todos'
    ? productos
    : productos.filter((producto) => producto.categoria === categoria);

  return (
    <SafeAreaView style={estilos.pantalla} edges={['left', 'right', 'bottom']}>
      <FlatList
        data={cargando || error ? [] : filtrados}
        keyExtractor={(producto) => producto.id.toString()}
        contentContainerStyle={estilos.contenido}
        renderItem={({ item }) => (
          <Producto producto={item} alPresionar={() => navegacion.push(`/detalle/${item.id}`)} />
        )}
        ListHeaderComponent={(
          <View style={estilos.bloque}>
            <Text style={estilos.titulo}>No hace falta que sea finde para un buen vino.</Text>
            <Boton titulo={`Ver carrito (${cantidadTotal})`} alPresionar={() => navegacion.push('/carrito')} />
            <Text style={estilos.subtitulo}>Filtrar por categoría</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {categorias.map((nombre) => (
                <Boton
                  key={nombre}
                  titulo={nombre}
                  secundario={categoria !== nombre}
                  alPresionar={() => cambiarCategoria(nombre)}
                />
              ))}
            </ScrollView>
          </View>
        )}
        ListEmptyComponent={(
          cargando
            ? <ActivityIndicator size="large" color="#782E47" />
            : <Text style={estilos.error}>{error || 'No hay vinos en esta categoría.'}</Text>
        )}
        ListFooterComponent={<Text style={estilos.texto}>Pago de prueba: no se realiza ningún cobro.</Text>}
      />
    </SafeAreaView>
  );
}
