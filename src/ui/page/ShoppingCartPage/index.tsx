import CartItemTable from "./component/CartItemTable.tsx";
import {useContext, useEffect, useState} from "react";
import {LoginUserContext} from "../../../context/loginUserContext.ts";
import * as CartItemApi from "../../../api/CartItemApi.ts";
import type {CartItemDto} from "../../../data/cartitem.type.ts";
import {Link, useNavigate} from "@tanstack/react-router";
import {Button} from "react-bootstrap";
import * as TransactionApi from "../../../api/TransactionApi.ts";
import MenuBar from "../../component/MenuBar";
import BottomBar from "../../component/BottomBar";
import TopNavBarForCart from "../../component/TopNavBarForCart";

export default function ShoppingCartPage() {
  const loginUser = useContext(LoginUserContext);
  const [cartItemList, setCartItemList] = useState<CartItemDto[] | undefined>(undefined);
  const navigate = useNavigate();
  const [totalPrice, setTotalPrice] = useState(0);

  const getAllCartItem = async () => {
    try {
      const responseData = await CartItemApi.getCartItem();
      setCartItemList(responseData);
      calculateTotalPrice(responseData);
    } catch {
      navigate({to: "/error"});
    }
  }

  const calculateTotalPrice = (cartItemList: CartItemDto[]) => {
    const total = cartItemList.reduce(
      (sum, cartItem) => sum + cartItem.price * cartItem.cartQuantity,
      0
    );
    setTotalPrice(total);
  }

  const handleCheckOut = async () => {
    try {
      const responseData = await TransactionApi.createTransaction();
      navigate({to: "/checkout/$tid", params: {tid: responseData.tid.toString()}});
    } catch {
      navigate({to: "/error"});
    }
  }

  const renderingProceedCheckout = () => {
    if (!cartItemList || cartItemList.length === 0) {
      return (
        <Link to="/">
          <Button
            className="rounded-0 py-3 px-5"
            style={{backgroundColor: "black", fontFamily: "Roboto", border: "none"}}
          >
            Continue Shopping
          </Button>
        </Link>
      )
    } else {
        return (
          <Button
            onClick={handleCheckOut}
            className="rounded-0 py-3 px-5"
            style={{backgroundColor: "#2E3898", fontFamily: "Roboto", border: "none"}}
          >
            Checkout
          </Button>
        )
    }
  }

  useEffect(() => {
    window.scrollTo(0, 0);
  },[]);

  useEffect(() => {
    if (loginUser) {
      getAllCartItem();
    } else if(loginUser === null) {
      navigate({to: "/login"})
    }
  }, [loginUser]);

  return (
    <>
      <MenuBar />
      <TopNavBarForCart />
      <CartItemTable
        cartItemList={cartItemList}
        setCartItemList={setCartItemList}
        totalPrice={totalPrice}
        calculateTotalPrice={calculateTotalPrice}
      />
      <div className="d-flex justify-content-end pe-5">
        {renderingProceedCheckout()}
      </div>
      <br/>
      <BottomBar />
    </>
  )
}