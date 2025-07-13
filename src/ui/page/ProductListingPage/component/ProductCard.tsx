import {Button, Card} from "react-bootstrap";
import type {GetAllProductDto} from "../../../../data/product.type.ts";
import {Link} from "@tanstack/react-router";

type Props = {
  getAllProductDto: GetAllProductDto
}

export default function ProductCard({getAllProductDto}: Props) {
  return (
    <Card style={{ width: "16rem", height: "30rem"}}>
      <Card.Img
        variant="top"
        style={{width: "100%", height: "16rem"}}
        src={getAllProductDto.imageUrl}/>
      <Card.Body>
        <Card.Title
          style={{height: '5rem', fontFamily: 'Roboto, sans-serif', fontSize: '16px', fontWeight: "bold"}}
        >
          {getAllProductDto.name}
        </Card.Title>
        <Card.Text style={{fontFamily: 'Roboto, sans-serif'}}>
          HK${getAllProductDto.price.toLocaleString(undefined, {minimumFractionDigits: 2})} <br/>
          {getAllProductDto.hasStock? "In Stock" : "Out of Stock"}
        </Card.Text>
        <div className="d-flex justify-content-center">
          <Link
            to="/product/$pid"
            params={{
              pid: getAllProductDto.pid.toString(),
            }}
          >
            <Button
              style={{fontFamily: 'Roboto, sans-serif', width: '10rem', backgroundColor: "#2E3898", borderColor: "transparent"}}
              className="d-flex, justify-content-center rounded-0"
            >
              SHOP
            </Button>
          </Link>
        </div>
      </Card.Body>
    </Card>
  )
}