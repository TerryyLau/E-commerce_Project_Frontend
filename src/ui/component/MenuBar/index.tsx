import {Container, Navbar} from "react-bootstrap";

export default function MenuBar() {
  return (
    <Navbar style={{backgroundColor: "#2E3898", height: "42px"}}>
      <Container className="d-flex justify-content-center align-items-center">
        <Navbar.Brand
          className="text-center text-white"
          style={{fontFamily: "RidgewaySans", fontSize: "12px", fontWeight: "bolder"}}
        >
          FREE Shipping on order over HK$500.
        </Navbar.Brand>
      </Container>
    </Navbar>
  )

}