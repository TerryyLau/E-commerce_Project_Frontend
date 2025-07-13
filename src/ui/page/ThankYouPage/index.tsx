import photo from "./photo/thankyou.jpg"
import {Button, Container} from "react-bootstrap";
import {Link} from "@tanstack/react-router";

export default function ThankYouPage() {

  return (
    <Container>
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ height: "100vh", position: "relative" }} // Add position: relative
      >
        <img
          style={{ width: "640px", height: "426px" }}
          src={photo}
        />
        <Link to="/">
          <Button
            className="me-2"
            style={{
              backgroundColor: "#2E3898",
              color: "white",
              borderColor: "transparent",
              position: "absolute",
              top: "10%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              zIndex: 10,
            }}
          >
            Back to Home
          </Button>
        </Link>
      </div>
    </Container>
  );
}