import { createContext, useState } from 'react';

export const ContextoCarrito = createContext();

export function ProveedorCarrito({ children }) {
  const [carrito, actualizarCarrito] = useState([]);

  function agregarProducto(producto) {
    actualizarCarrito((anterior) => {
      const existente = anterior.find((item) => item.id === producto.id);
      if (producto.stock < 1) return anterior;
      if (existente) {
        return anterior.map((item) => item.id === producto.id
          ? { ...item, cantidad: Math.min(item.cantidad + 1, producto.stock) }
          : item);
      }
      return [...anterior, { ...producto, cantidad: 1 }];
    });
  }

  function cambiarCantidad(id, cantidad) {
    if (cantidad < 1) {
      actualizarCarrito((anterior) => anterior.filter((item) => item.id !== id));
      return;
    }
    actualizarCarrito((anterior) => anterior.map((item) => item.id === id
      ? { ...item, cantidad: Math.min(cantidad, item.stock) }
      : item));
  }

  function vaciarCarrito() {
    actualizarCarrito([]);
  }

  const total = carrito.reduce((suma, item) => suma + item.precio * item.cantidad, 0);
  const cantidadTotal = carrito.reduce((suma, item) => suma + item.cantidad, 0);

  return (
    <ContextoCarrito.Provider value={{ carrito, total, cantidadTotal, agregarProducto, cambiarCantidad, vaciarCarrito }}>
      {children}
    </ContextoCarrito.Provider>
  );
}
