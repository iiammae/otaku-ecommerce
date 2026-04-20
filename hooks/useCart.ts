import { useCart as useCartContext } from '../context/CartContext';

/** Hook wrapper around CartContext */
export const useCart = () => {
  return useCartContext();
};
