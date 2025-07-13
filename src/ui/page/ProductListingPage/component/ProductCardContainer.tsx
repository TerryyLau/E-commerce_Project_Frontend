import {Carousel, Col, Container, Row} from "react-bootstrap";
import type {GetAllProductDto} from "../../../../data/product.type.ts";
import {useEffect, useState} from "react";
import ProductCard from "./ProductCard.tsx";
import * as ProductApi from "../../../../api/ProductApi.ts";
import LoadingContainer from "../../../component/LoadingContainer";
import FilterForm from "./FilterForm.tsx";

type Props = {
  productFilter: string;
  handleProductFilterChange: (product: string) =>  void;
  product: string;
}

export default function ProductCardContainer({product, productFilter, handleProductFilterChange}: Props) {
  const [getAllProductDtoList, setGetAllProductDtoList] = useState<GetAllProductDto[] | undefined>(undefined);

  const getAllProduct = async () => {
    try {
      const reponseData = await ProductApi.getAllProduct();
      setGetAllProductDtoList(reponseData);
    } catch {
      // navigate({to: "/error"});

    }
  }

  useEffect(() => {
    getAllProduct()
  }, []);

  if(!getAllProductDtoList){
    return <LoadingContainer />
  }

  return (
    <>
      <Carousel controls={false} pause={false} slide={false} indicators={true}>
        <Carousel.Item>
          <div style={{ position: "relative" }}>
            <img
              src="https://www.patagonia.com.hk/cdn/shop/collections/Climbing.jpg?v=1738649995&width=1400"
              alt="First slide"
              style={{ width: '100%', maxHeight: '350px', objectFit: 'cover' }}
            />
            <div
              className="d-flex justify-content-center align-items-center"
              style={{
                position: "absolute",
                top: "50%",
                left: "10%",
                transform: "translate(-50%, -50%)",
                color: "white", // Adjust text color for visibility
                backgroundColor: "rgba(0, 0, 0, 0.1)",
                textAlign: "center",
              }}
            >
              <h3
                style={{fontFamily: "RidgewaySans, sans-serif", fontSize: "40px"}}
              >
                Training
              </h3>
            </div>
          </div>
        </Carousel.Item>
        <Carousel.Item>
          <div style={{ position: "relative" }}>
            <img
              src="https://www.patagonia.com.hk/cdn/shop/collections/Water_Sports.jpg?v=1738903242&width=1400"
              alt="First slide"
              style={{ width: '100%', maxHeight: '350px', objectFit: 'cover' }}
            />
            <div
              className="d-flex justify-content-center align-items-center"
              style={{
                position: "absolute",
                top: "50%",
                left: "13%",
                transform: "translate(-50%, -50%)",
                color: "white", // Adjust text color for visibility
                backgroundColor: "rgba(0, 0, 0, 0.1)",
                textAlign: "center",
              }}
            >
              <h3
                style={{fontFamily: "RidgewaySans, sans-serif", fontSize: "40px"}}
              >
                Water Sports
              </h3>
            </div>
          </div>
        </Carousel.Item>
        <Carousel.Item>
          <div style={{ position: "relative" }}>
            <img
              src="https://www.patagonia.com.hk/cdn/shop/collections/Hiking.jpg?v=1738903096&width=1400"
              alt="First slide"
              style={{ width: '100%', maxHeight: '350px', objectFit: 'cover' }}
            />
            <div
              className="d-flex justify-content-center align-items-center"
              style={{
                position: "absolute",
                top: "50%",
                left: "10%",
                transform: "translate(-50%, -50%)",
                color: "white", // Adjust text color for visibility
                backgroundColor: "rgba(0, 0, 0, 0.1)",
                textAlign: "center",
              }}
            >
              <h3
                style={{fontFamily: "RidgewaySans, sans-serif", fontSize: "40px"}}
              >
                Camping
              </h3>
            </div>
          </div>
        </Carousel.Item>
      </Carousel>


      <Container className="mt-3">
        <FilterForm
          productFilter={productFilter}
          handleProductFilterChange={handleProductFilterChange}
        />
        <Row>
          {
            getAllProductDtoList
              .filter((getAllProductDto) => (
                getAllProductDto.name.toLowerCase().includes(product.toLowerCase())
              ))
              .map((getAllProductDto) => (
              <Col
                key={getAllProductDto.pid}
                className="d-flex justify-content-center my-sm-2"
              >
                <ProductCard getAllProductDto={getAllProductDto}/>
              </Col>
            ))
          }
        </Row>
      </Container>
    </>
  )
}