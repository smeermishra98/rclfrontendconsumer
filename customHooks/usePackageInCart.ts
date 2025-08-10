import { useEffect, useState } from "react";
import { useCart } from "../src/providers/cart";

export const usePackageInCart = (packageId: number) => {
  const { cart } = useCart();

  const [isPackageInCart, setIsPackageInCart] = useState<boolean>(false);

  useEffect(() => {
    let isPackInCart = false;
    for (let index = 0; index < cart.length; index++) {
      const cartItem = cart[index];
      if (packageId === cartItem?.product?.package?.id) {
        isPackInCart = true;
        break;
      }
    }
    setIsPackageInCart(isPackInCart);
  }, [cart, packageId]);

  return isPackageInCart;
};
