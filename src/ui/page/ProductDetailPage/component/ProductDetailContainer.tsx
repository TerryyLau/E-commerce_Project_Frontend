import {useContext, useEffect, useState} from "react";
import type {ProductDetailDto} from "../../../../data/product.type.ts";
import {Button, Card, Col, Row} from "react-bootstrap";
import QuantitySelector from "../../../component/QuantitySelector";
import {useNavigate, useParams} from "@tanstack/react-router";
import * as ProductApi from "../../../../api/ProductApi.ts";
import LoadingContainer from "../../../component/LoadingContainer";
import {putCartItem} from "../../../../api/CartItemApi.ts";
import {LoginUserContext} from "../../../../context/loginUserContext.ts";


export default function ProductDetailContainer() {
  const loginUser = useContext(LoginUserContext);

  const {pid} = useParams({from: "/product/$pid"});
  const navigate = useNavigate();

  const [productDetailDto, setProductDetailDto] = useState<ProductDetailDto | undefined>(undefined);
  const [quantity, setQuantity] = useState<number>(1);

  const [isAddingCart, setIsAddingCart] = useState(false);
  const [isSuccessAddedCart, setIsSuccessAddedCart] = useState(false);

  const quantityMinusOne = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  }

  const quantityPlusOne = () => {
    if (quantity < productDetailDto!.stock) {
      setQuantity(quantity + 1);
    }
  }

  const getProductByPid = async () => {
    try {
      const responseData = await ProductApi.getProductByPid(pid);
      setProductDetailDto(responseData);
    } catch {
      navigate({to: "/error"});
    }
  }

  useEffect(() => {
    getProductByPid()
  }, []);


  const handleAddToCart = async () => {
    if (loginUser === null) {
      navigate({to: "/login"});
    } else if (loginUser) {
      try {
        setIsAddingCart(true);
        await putCartItem(pid, quantity);
        setIsAddingCart(false);
        setIsSuccessAddedCart(true);

        setTimeout(() => {
          setIsSuccessAddedCart(false)
        }, 3000);

      } catch {
        navigate({to: "/error"})
      }
    }
  }

    if (!productDetailDto) {
      return <LoadingContainer/>
    }

    return (
      <>
        <Card className="m-4 border border-white rounded-0" style={{maxWidth: '100%'}}>
          <Row className="g-3 align-items-center">
            <Col md={6}>
              <Card.Img
                src={productDetailDto.imageUrl}/>
            </Col>
            <Col md={6}>
              <Card.Body>
                <Card.Title className="mb-3">
                  <h4 style={{fontFamily: 'Roboto', fontWeight: 'bold'}}>
                    {productDetailDto.name}
                  </h4><br/>
                  <h5 style={{fontFamily: 'Robot', fontWeight: 'bold'}}
                  >
                    HK${productDetailDto.price.toLocaleString()}
                  </h5>
                </Card.Title>

                <div className="mt-5">
                  <p style={{fontFamily: "Roboto"}}>Stock Quantity: {productDetailDto.stock}</p>
                </div>

                <br/>


                <div className="mt-3">
                  <div>
                    <p style={{fontFamily: "Roboto"}}>Quantity:</p>
                  </div>
                  <div>
                    <QuantitySelector
                      quantity={quantity}
                      quantityMinusOne={quantityMinusOne}
                      quantityPlusOne={quantityPlusOne}
                    />
                  </div>
                </div>


                <div className="d-grid gap-2, mt-4">
                  {
                    isSuccessAddedCart
                      ? (
                        <Button
                          disabled={isAddingCart}
                          onClick={handleAddToCart}
                          variant="success"
                          className="rounded-0 p-4"
                          style={{fontFamily: "Roboto", border: "none"}}>
                          ADDED TO CART ALREADY
                        </Button>
                      ) : (
                        <Button
                          disabled={isAddingCart}
                          onClick={handleAddToCart}
                          variant="outline-light"
                          className="rounded-0 p-4"
                          style={{backgroundColor: "#2E3898", fontFamily: "Roboto", border: "none"}}>
                          ADD TO CART
                        </Button>
                      )
                  }
                </div>
              </Card.Body>
            </Col>
          </Row>
        </Card>

        <div
          className="rounded-2"
          style={{backgroundColor: "lightgrey", fontFamily: "Roboto"}}>
          <div
            className="p-3"
            style={{fontWeight: "bolder"}}>
            <h2>Description</h2>
          </div>
          <div
            className="p-3"
            style={{whiteSpace: 'pre-line'}}
          >
            {productDetailDto.description}
          </div>
        </div>
      </>
    )
}