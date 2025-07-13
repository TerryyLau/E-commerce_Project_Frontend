import QuantitySelector from "../../../component/QuantitySelector";
import {useState} from "react";
import type {CartItemDto} from "../../../../data/cartitem.type.ts";
import * as CartItemApi from "../../../../api/CartItemApi.ts";
import {useNavigate} from "@tanstack/react-router";

type Props = {
  dto: CartItemDto
  setCartItemList: (cartItemList: CartItemDto[]) => void;
  cartItemList: CartItemDto[];
  calculateTotalPrice: (cartItemList: CartItemDto[]) => void;
}

export default function CartItemTableRow({dto, setCartItemList, cartItemList, calculateTotalPrice}: Props) {
  const [quantity, setQuantity] = useState(dto.cartQuantity);
  // const [isDeleting, setIsDeleting] = useState(false);
  const navigate = useNavigate();


  const quantityMinusOne = async () => {
    if (quantity > 1) {
      try {
        await CartItemApi.patchCartItemByPid(dto.pid, quantity - 1);
        setQuantity(quantity - 1);
        updateCartItem(quantity - 1);
      } catch {
        navigate({to: "/error"});
      }
    }
  }

  const quantityPlusOne = async () => {
    if (quantity < dto.stock) {
      try {
        await CartItemApi.patchCartItemByPid(dto.pid, quantity + 1);
        setQuantity(quantity + 1);
        updateCartItem(quantity + 1);
      } catch {
        navigate({to: "/error"});
      }
    }
  }

  const updateCartItem = (newQuantity: number) => {
    const updatedCartItemList = cartItemList.map(cartItem => {
      if (cartItem.pid === dto.pid) {
        return {...cartItem, cartQuantity: newQuantity};
      }
      return cartItem;
    });
    setCartItemList(updatedCartItemList);
    calculateTotalPrice(updatedCartItemList);
  }

  const handleDeleteItem = async () => {
    // setIsDeleting(true);
    try {
      await CartItemApi.deleteCartItem(dto.pid);
      const responseData = cartItemList.filter(cartItemDto => cartItemDto.pid !== dto.pid);
      setCartItemList(responseData);
      calculateTotalPrice(responseData);
    } catch {
      navigate({to: "/error"});
    }

  }

  return (
    <tr>
      <td>
        <div className="d-flex align-items-center">
          <div>
            <img
              src={dto.imageUrl}
              style={{width: "80px", height: "80px"}}
            />
          </div>
          <div className="m-4">
            {dto.name}
          </div>
        </div>
      </td>
      <td>${dto.price.toFixed(2)}</td>
      <td>
        <div className="d-flex justify-content-start align-items-center">
          <div>
            <QuantitySelector
              quantity={quantity}
              quantityMinusOne={quantityMinusOne}
              quantityPlusOne={quantityPlusOne}
            />
          </div>
          <div className="ms-4">
            <button
              className="border-0 bg-transparent"
              onClick={handleDeleteItem}
            >
              <svg xmlns="http://www.w3.org/2000/svg"
                   width="16"
                   height="16"
                   fill="currentColor"
                   className="bi bi-trash"
                   viewBox="0 0 16 16">
                <path
                  d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z"/>
                <path
                  d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z"/>
              </svg>
            </button>
          </div>
        </div>
      </td>
      <td style={{textAlign: "right"}}>${(dto.price * quantity).toFixed(2)}</td>
    </tr>
  )
}