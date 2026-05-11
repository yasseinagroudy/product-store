import { createContext, useContext, useState } from "react";
const CartContext = createContext();
export const useCart = () => useContext(CartContext);
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const addToCart = (product) => setCart(prev => {
    const exists = prev.find(i => i.id === product.id);
    return exists ? prev.map(i => i.id === product.id ? {...i, qty: i.qty+1} : i) : [...prev, {...product, qty:1}];
  });
  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));
  return <CartContext.Provider value={{cart, addToCart, removeFromCart}}>{children}</CartContext.Provider>;
};