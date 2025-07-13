import {Link} from "@tanstack/react-router";
import {Container, Nav, Navbar} from "react-bootstrap";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faChevronLeft} from "@fortawesome/free-solid-svg-icons";

export default function TopNavBarForCheckout() {
  return (
    <Navbar style={{ backgroundColor: "#F2F2F2" }} sticky="top">
      <Container
        style={{ height: "60px" }}
        className="d-flex align-items-center pt-3 position-relative"
      >
        <Nav className="me-auto">
          <Link
            to="/shoppingcart"
            style={{
              color: "inherit",
              textDecoration: "none",
            }}
          >
            <Nav
              style={{
                fontFamily: "Roboto, sans-serif",
                color: "black",
                fontSize: "16px",

              }}
            >
              <div className="d-flex justify-content-center align-items-center">
                <FontAwesomeIcon
                  icon={faChevronLeft}
                  style={{marginRight: "10px"}}
                />
                Back to bag
              </div>

            </Nav>
          </Link>
        </Nav>

        <div
          style={{
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
            fontFamily: "Georgia",
            color: "black",
            fontSize: "28px",
            fontWeight: "bolder",
          }}
        >
          <Link
            to="/"
            style={{
              color: "inherit",
              textDecoration: "none",
            }}
          >
            schilthorn
          </Link>
        </div>

        <Nav></Nav>
      </Container>
    </Navbar>
  )
}