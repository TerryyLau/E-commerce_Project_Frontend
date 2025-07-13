import {Link} from "@tanstack/react-router";
import {Badge, Button, Container, Nav, Navbar, Offcanvas, Spinner, Table} from "react-bootstrap";
import {useContext, useEffect, useState} from "react";
import * as FirebaseAuthService from "../../../authService/FirebaseAuthService.ts"
import {LoginUserContext} from "../../../context/loginUserContext.ts";
import type {CartItemDto} from "../../../data/cartitem.type.ts";
import * as CartItemApi from "../../../api/CartItemApi.ts";

export default function TopNavBar() {
  const loginUser = useContext(LoginUserContext);
  const [cartItemList, setCartItemList] = useState<CartItemDto[] | undefined>(undefined);
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [cartCount, setCartCount] = useState(0);

  const handleLogout = async () => {
    await FirebaseAuthService.signOut()
  }


  const getAllCartItem = async () => {
    try {
      const responseData = await CartItemApi.getCartItem();
      setCartItemList(responseData);
      const totalQuantity = responseData.reduce((sum, item) => sum + item.cartQuantity, 0);
      setCartCount(totalQuantity);
    } catch {
      // navigate({to: "/error"});
    }
  }

  useEffect(() => {
    getAllCartItem()
  }, []);


  const renderingCartCount = () => {
    if (!cartItemList || cartItemList.length === 0) {
      return (
        <></>
      )
    }
    else {
      return (
        cartCount
      )
    }
  }

  const renderingViewCartButton = () => {
    if (!cartItemList || cartItemList.length === 0) {
      return (
        <Link to="/">
          <Button onClick={handleClose}
            style={{
              fontFamily: "Roboto",
              width: "100%",
              backgroundColor: "black",
              color: "white",
              borderColor: "transparent"}}
          >
            Continue Shopping
          </Button>
        </Link>
      )
    } else {
      return (
        <Link to="/shoppingcart">
          <Button
            style={{
              fontFamily: "Roboto",
              width: "100%",
              backgroundColor: "#2E3898",
              color: "white",
              borderColor: "transparent"}}
          >
            View Cart
          </Button>
        </Link>
      )
    }
  }


  const renderLoginContainer = () => {
    if(loginUser){
      return (
        <>
          <div className="d-flex justify-content-center align-items-center">
            <div>
              {/*<Link to="/shoppingcart">*/}
                <div className="me-3 position-relative" onClick={() => { handleShow(); getAllCartItem(); }}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    fill="black"
                    className="bi bi-cart3"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .49.598l-1 5a.5.5 0 0 1-.465.401l-9.397.472L4.415 11H13a.5.5 0 0 1 0 1H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5M3.102 4l.84 4.479 9.144-.459L13.89 4zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4m7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4m-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2m7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2"
                    />
                  </svg>
                  <Badge
                    bg="danger"
                    className="position-absolute top-0 start-100 translate-middle rounded-pill"
                    style={{fontSize: "12px"}}
                  >
                    {renderingCartCount()}
                  </Badge>
                </div>
              <Offcanvas show={show} onHide={handleClose} placement="end">
                  <Offcanvas.Header closeButton>
                    <Offcanvas.Title>Cart</Offcanvas.Title>
                  </Offcanvas.Header>
                  <Offcanvas.Body>
                    <Table className="table align-middle mb-0">
                      <thead style={{backgroundColor: "white"}}>
                      <tr>
                        <th style={{fontSize: "12px"}}>Product</th>
                        <th></th>
                        <th style={{fontSize: "12px", textAlign: "right"}}>Quantity</th>
                        <th style={{fontSize: "12px", textAlign: "right"}}>Unit Price</th>
                      </tr>
                      </thead>
                      <tbody>
                        {cartItemList && cartItemList.map((cartItemDto) => (
                          <tr>
                            <td>
                              <img
                                src={cartItemDto.imageUrl}
                                style={{width: "40px", height: "40px"}}
                              />
                            </td>
                            <td style={{fontSize: "12px"}}>{cartItemDto.name}</td>
                            <td style={{fontSize: "12px", textAlign: "right"}}>{cartItemDto.cartQuantity}</td>
                            <td style={{fontSize: "12px", textAlign: "right"}}>{cartItemDto.price.toFixed(2)}</td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot>
                        <tr>
                          <td
                            colSpan={3}
                            style={{textAlign: "right", fontSize: "15px", fontWeight: "bolder"}}
                          >
                            Total:
                          </td>
                          <td
                            colSpan={1}
                            style={{textAlign: "right", fontSize: "15px", fontWeight: "bolder"}}
                          >
                            {cartItemList &&
                              `HK$${cartItemList
                                .reduce((total, cartItemDto) =>
                                  total + cartItemDto.price * cartItemDto.cartQuantity, 0)
                                .toFixed(2)}`
                            }
                          </td>
                        </tr>
                      </tfoot>
                    </Table>
                    <br/>
                    {renderingViewCartButton()}
                  </Offcanvas.Body>
                </Offcanvas>
              {/*</Link>*/}
            </div>
            <div className="text-black" style={{fontSize: "14px"}}>
              {loginUser.email}
            </div>
            <div className="ms-3" onClick={handleLogout}>
              <svg xmlns="http://www.w3.org/2000/svg"
                   width="24"
                   height="24"
                   fill="black"
                   className="bi bi-box-arrow-right"
                   viewBox="0 0 16 16"
              >
                <path fillRule="evenodd"
                      d="M10 12.5a.5.5 0 0 1-.5.5h-8a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 .5.5v2a.5.5 0 0 0 1 0v-2A1.5 1.5 0 0 0 9.5 2h-8A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h8a1.5 1.5 0 0 0 1.5-1.5v-2a.5.5 0 0 0-1 0z"/>
                <path fillRule="evenodd"
                      d="M15.854 8.354a.5.5 0 0 0 0-.708l-3-3a.5.5 0 0 0-.708.708L14.293 7.5H5.5a.5.5 0 0 0 0 1h8.793l-2.147 2.146a.5.5 0 0 0 .708.708z"/>
              </svg>
            </div>
          </div>

        </>
      )
    } else if (loginUser === undefined) {
      return (
        <Spinner/>
      )
    } else {
      return (
        <Link to="/login">
          <div className="me-3">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="black"
              className="bi bi-person"
              viewBox="0 0 16 16"
            >
              <path
                d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z"
              />
            </svg>
          </div>
        </Link>
      )
    }
  }


  return (
    <Navbar style={{backgroundColor: "white"}} sticky="top">
      <Container
        fluid
        style={{height: "48px"}}
        className="d-flex justify-content-between align-items-center"
      >
        <Navbar.Brand>
          <div className="ms-3">
            <Nav className="me-auto align-items-center">
              <Link
                to="/aboutus"
                style={{
                  color: "inherit",
                  textDecoration: "none"
                }}
              >
                <Nav
                  className="me-3"
                  style={{fontFamily: "Roboto, sans-serif", color: "black", fontSize: "16px"}}
                >
                  Stories
                </Nav>
              </Link>
              <Link
                to="/"
                style={{
                  color: "inherit",
                  textDecoration: "none"
                }}
              >
                <Nav
                  className="me-3"
                  style={{fontFamily: "Roboto, sans-serif", color: "black", fontSize: "16px"}}
                >
                  Products
                </Nav>
              </Link>
            </Nav>
          </div>
        </Navbar.Brand>


        <Navbar.Brand>
          <div className="ms-3">
            <Nav className="me-auto">
                <Link
                  to="/"
                  style={{
                    color: "inherit",
                    textDecoration: "none"
                  }}
                >
                  <Nav
                    className="ms-3"
                    style={{fontFamily: "Georgia", color: "black", fontSize: "20px", fontWeight: "bolder"}}
                  >
                    schilthorn

                  </Nav>
                </Link>
            </Nav>
          </div>
        </Navbar.Brand>

        <div className="navbar-right d-flex align-items-center">
          <Navbar.Brand>
            <Link to="/">
              <div className="me-3">
                <svg xmlns="http://www.w3.org/2000/svg"
                     width="24"
                     height="24"
                     fill="black"
                     className="bi bi-house"
                     viewBox="0 0 16 16">
                  <path
                    d="M8.707 1.5a1 1 0 0 0-1.414 0L.646 8.146a.5.5 0 0 0 .708.708L2 8.207V13.5A1.5 1.5 0 0 0 3.5 15h9a1.5 1.5 0 0 0 1.5-1.5V8.207l.646.647a.5.5 0 0 0 .708-.708L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293zM13 7.207V13.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V7.207l5-5z"/>
                </svg>
              </div>
            </Link>
          </Navbar.Brand>

          <Navbar.Brand>
            {renderLoginContainer()}
          </Navbar.Brand>
        </div>
      </Container>
    </Navbar>
  )

}