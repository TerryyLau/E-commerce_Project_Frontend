import {Card, Col, Row} from "react-bootstrap";

export default function AboutUsContainer() {
  return (
    <>
      <div style={{ position: "relative" }}>
        <img
          src="https://www.patagonia.com.hk/cdn/shop/collections/Mountain_Biking.jpg?v=1738902991&width=1400"
          alt="First slide"
          style={{ width: '100%', maxHeight: '400px', objectFit: 'cover' }}
        />
        <div
          className="d-flex justify-content-center align-items-center"
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            color: "white", // Adjust text color for visibility
            textAlign: "center",
          }}
        >
          <h3
            style={{fontFamily: "RidgewaySans, sans-serif", fontSize: "40px"}}
          >
            Our Stories
          </h3>
        </div>
      </div>

      <div>
        <Card className="m-5 border border-white rounded-0" style={{ maxWidth: '100%' }}>
          <Row className="g-5 align-items-center">
            <Col md={6}>
              <Card.Img src="https://m.media-amazon.com/images/I/815iV0EkfkL._UF1000,1000_QL80_.jpg" />
            </Col>
            <Col md={6}>
              <Card.Body>
                <Card.Title className="mb-3">
                  <h2 style={{fontFamily: 'Roboto, sans-serif', fontWeight: 'bold', color: "#2E3898"}}>
                    Innovation is in Our DNA
                  </h2>
                </Card.Title>
                <Card.Text>
                  <p style={{fontFamily: 'Roboto, sans-serif', fontSize: '16px'}}>
                    We design, test, and perfect all our products at our Mountain and Cycling design centers
                    and R&D lab facilities in Europe. Outdoor enthusiasts from around the world inform our
                    engineering team, and we design our products with the help of pro athletes and industry leaders.
                  </p>
                </Card.Text>
              </Card.Body>
            </Col>
          </Row>
        </Card>

        <Card className="m-5 border border-white rounded-0" style={{ maxWidth: '100%' }}>
          <Row className="g-5 align-items-center">
            <Col md={6}>
              <Card.Body>
                <Card.Title className="mb-3">
                  <h2 style={{fontFamily: 'Roboto, sans-serif', fontWeight: 'bold', color: "#2E3898"}}>
                    High-Performance Products without the Premium Price
                  </h2>
                </Card.Title>
                <Card.Text>
                  <p style={{fontFamily: 'Roboto, sans-serif', fontSize: '16px'}}>
                    Decathlon is the world’s largest sporting goods retailer, with over 1,700 stores all around the
                    world. With our vertical business model, including research and development facilities, production,
                    and supply chain in-house - we can offer high-performing products without the premium price.
                  </p>
                </Card.Text>
              </Card.Body>
            </Col>
            <Col md={6}>
              <Card.Img src="https://img.joomcdn.net/4ac70bc5419f68e2e5b175509baabd2000ed379c_1024_682.jpeg" />
            </Col>
          </Row>
        </Card>
      </div>
    </>

  )
}