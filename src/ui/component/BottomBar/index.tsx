import {Col, Nav, Row} from "react-bootstrap";
import {Link} from "@tanstack/react-router";

export default function BottomBar() {
  return (
    <div className="mt-5" style={{backgroundColor: "#2E3898"}}>
      <Row>
        <Col sm={4}>
          <div
            className="ms-5 d-flex justify-content-center align-items-center"
            style={{ minHeight: "100%", color: "white", fontWeight: "bolder", fontSize: "50px", fontFamily: "Georgia"}}
          >
            schilthorn
          </div>
        </Col>
        <Col sm={8}>
          <div className="m-5" style={{ borderLeft: "2px solid white", height: "18rem" }}>
            <div className="m-5">
              <Nav className="flex-column">
                <Link
                  to="/aboutus"
                  style={{
                    color: "inherit",
                    textDecoration: "none"
                  }}
                >
                  <Nav
                    className="mb-3"
                    style={{fontFamily: "Roboto, san-serif", fontSize: "18px", color: "white"}}
                  >
                    Stories
                  </Nav>
                </Link>
                <br/>
                <Link
                  to="/"
                  style={{
                    color: "inherit",
                    textDecoration: "none"
                  }}
                >
                  <Nav
                    className="mb-3"
                    style={{fontFamily: "Roboto, san-serif", fontSize: "18px", color: "white"}}
                  >
                    Products
                  </Nav>
                </Link>
                <br/>

                <Nav
                  className="mb-3 d-flex justify-content-between"
                  style={{fontFamily: "Roboto, san-serif", fontSize: "18px", color: "white"}}
                >
                  Follow Us
                </Nav>

                <br/>
                <Nav className="d-flex justify-content-between">
                  <img
                    style={{width: "25px"}}
                    src="https://www.lego.com/_next/static/images/facebook-895fba5a20c4facacb9655dade1d256c.svg"
                  />

                  <img
                    style={{width: "25px"}}
                    src="https://www.lego.com/_next/static/images/twitter-4bee8e762dd6042960b804964fd64103.svg"
                  />

                  <img
                    style={{width: "25px"}}
                    src="https://www.lego.com/_next/static/images/instagram-e47f0d4b15ff76083b415be91e96f43b.svg"
                  />

                  <img
                    style={{width: "25px"}}
                    src="https://www.lego.com/_next/static/images/youtube-c51b2c62583921aae813fdc55df5f9d2.svg"
                  />
                </Nav>

              </Nav>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  )
}