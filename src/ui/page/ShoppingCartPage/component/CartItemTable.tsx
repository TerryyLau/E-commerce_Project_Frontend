import {Table} from "react-bootstrap";
import LoadingContainer from "../../../component/LoadingContainer";
import type {CartItemDto} from "../../../../data/cartitem.type.ts";
import CartItemTableRow from "./CartItemTableRow.tsx";

type Props = {
  cartItemList: CartItemDto[] | undefined;
  setCartItemList: (cartItemList: CartItemDto[]) => void;
  totalPrice: number;
  calculateTotalPrice: (cartItemList: CartItemDto[]) => void;
}

export default function CartItemTable({cartItemList, totalPrice, setCartItemList, calculateTotalPrice}: Props) {

  if(!cartItemList){
    return <LoadingContainer />
  }

  return (
    <>
      <div
        style={{paddingLeft: "4.5rem", paddingTop: "3rem", fontFamily: "Roboto", fontWeight: "bold", fontSize: "32px"}}>
        Your Cart
      </div>

      <div
        className="table-responsive"
        style={{
          backgroundColor: "white",
          borderRadius: "1rem",
          marginTop: "0.2rem",
          padding: "4rem"
        }}
      >
        <Table className="table align-middle mb-0">
          <thead style={{backgroundColor: "white"}}>
          <tr>
            <th style={{fontFamily: "Roboto", fontWeight: "bold", fontSize: "14px"}}>PRODUCT</th>
            <th style={{fontFamily: "Roboto", fontWeight: "bold", fontSize: "14px"}}>UNIT PRICE</th>
            <th style={{fontFamily: "Roboto", fontWeight: "bold", fontSize: "14px"}}>QUANTITY</th>
            <th style={{fontFamily: "Roboto", fontWeight: "bold", fontSize: "14px", textAlign: "right"}}>SUBTOTAL</th>
          </tr>
          </thead>
          <tbody>
            {cartItemList.map((cartItemDto) => (
              <CartItemTableRow
                key={cartItemDto.pid}
                dto={cartItemDto}
                cartItemList={cartItemList}
                setCartItemList={setCartItemList}
                calculateTotalPrice={calculateTotalPrice}
              />
              ))
            }
          </tbody>
          <tfoot>
            <tr>
              <td
                colSpan={3}
                style={{textAlign: "right"}}
              >
                Total:
              </td>
              <td
                colSpan={1}
                style={{textAlign: "right"}}
              >
                HK${totalPrice.toFixed(2)}
              </td>
            </tr>
          </tfoot>
        </Table>
      </div>
    </>
  )
}