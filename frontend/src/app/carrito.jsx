import { useContext, useState } from 'react';
import { ActivityIndicator, Image, Modal, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ContextoCarrito } from '../contexto/ContextoCarrito';
import { consultarApi, mostrarPrecio } from '../configuracion/api';
import { estilos } from '../estilos/estilos';
import Boton from '../componentes/Boton';

export default function Carrito() {
  const navegacion = useRouter();
  const { carrito, total, cambiarCantidad, vaciarCarrito } = useContext(ContextoCarrito);
  const [nombre, cambiarNombre] = useState('');
  const [direccion, cambiarDireccion] = useState('');
  const [referencia, cambiarReferencia] = useState('');
  const [cargando, cambiarCarga] = useState(false);
  const [error, cambiarError] = useState('');
  const [orden, guardarOrden] = useState(null);

  async function confirmarCompra() {
    if (cargando || carrito.length === 0) return;
    if (!nombre.trim() || !direccion.trim() || !referencia.trim()) {
      cambiarError('Completá nombre, dirección y alias de prueba.');
      return;
    }

    cambiarCarga(true);
    cambiarError('');
    const pedido = {
      comprador: {
        nombre: nombre.trim(),
        direccion: direccion.trim(),
        metodo: 'transferencia',
        referencia: referencia.trim(),
      },
      items: carrito.map((item) => ({ id: item.id, cantidad: item.cantidad })),
      total,
    };

    try {
      const respuesta = await consultarApi('/checkout', pedido);
      guardarOrden(respuesta);
      vaciarCarrito();
    } catch (problema) {
      cambiarError(problema.message);
    } finally {
      cambiarCarga(false);
    }
  }

  if (carrito.length === 0 && !orden) {
    return (
      <SafeAreaView style={estilos.centrado}>
        <Text style={estilos.titulo}>El carrito está vacío</Text>
        <Boton titulo="Volver al catálogo" alPresionar={() => navegacion.replace('/')} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={estilos.pantalla} edges={['left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={estilos.contenido}>
        <Text style={estilos.titulo}>Tu carrito</Text>
        {carrito.map((item) => (
          <View key={item.id} style={estilos.tarjetaProducto}>
            <Image source={{ uri: item.imagen }} style={estilos.imagenCatalogo} />
            <View style={estilos.flexible}>
              <Text style={estilos.subtitulo}>{item.nombre}</Text>
              <Text style={estilos.texto}>{mostrarPrecio(item.precio)} por unidad</Text>
              <View style={estilos.fila}>
                <Boton titulo="−" secundario alPresionar={() => cambiarCantidad(item.id, item.cantidad - 1)} />
                <Text style={estilos.texto}>{item.cantidad}</Text>
                <Boton titulo="+" secundario alPresionar={() => cambiarCantidad(item.id, item.cantidad + 1)} />
              </View>
            </View>
          </View>
        ))}

        <Text style={estilos.precio}>Total: {mostrarPrecio(total)}</Text>
        <Text style={estilos.subtitulo}>Datos para la compra de prueba</Text>
        <TextInput style={estilos.entrada} placeholder="Nombre y apellido" value={nombre} onChangeText={cambiarNombre} />
        <TextInput style={estilos.entrada} placeholder="Dirección" value={direccion} onChangeText={cambiarDireccion} />
        <TextInput style={estilos.entrada} placeholder="Alias ficticio" value={referencia} onChangeText={cambiarReferencia} />
        <Text style={estilos.texto}>Pago simulado por transferencia. No ingreses datos reales.</Text>
        {error !== '' && <Text role="alert" style={estilos.error}>{error}</Text>}
        {cargando && <ActivityIndicator size="large" color="#782E47" />}
        <Boton titulo="Confirmar compra" deshabilitado={cargando} alPresionar={confirmarCompra} />
        <Boton titulo="Vaciar carrito" secundario deshabilitado={cargando} alPresionar={vaciarCarrito} />
      </ScrollView>

      <Modal visible={Boolean(orden)} transparent animationType="fade" onRequestClose={() => guardarOrden(null)}>
        <View style={estilos.superposicion}>
          <View style={estilos.modal}>
            <Text style={estilos.titulo}>Compra confirmada</Text>
            <Text style={estilos.texto}>Orden: {orden?.id}</Text>
            <Text style={estilos.precio}>Total: {mostrarPrecio(orden?.total || 0)}</Text>
            <Text style={estilos.texto}>El pago fue simulado; no se realizó ningún cobro.</Text>
            <Boton titulo="Volver al catálogo" alPresionar={() => {
              guardarOrden(null);
              navegacion.replace('/');
            }} />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
