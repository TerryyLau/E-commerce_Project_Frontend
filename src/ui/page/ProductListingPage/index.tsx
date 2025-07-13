import TopNavBar from "../../component/TopNavBar";
import ProductCardContainer from "./component/ProductCardContainer.tsx";
import MenuBar from "../../component/MenuBar";
import {useEffect, useState} from "react";
import BottomBar from "../../component/BottomBar";

export default function ProductListingPage() {
  const [productFilter, setProductFilter] = useState<string>("")

  const handleProductFilterChange = (product: string) => {
    setProductFilter(product);
  }

  useEffect(() => {
    window.scrollTo(0, 0);
  },[]);

  return (
    <>
      <MenuBar />
      <TopNavBar />
      <ProductCardContainer
        product={productFilter}
        productFilter={productFilter}
        handleProductFilterChange={handleProductFilterChange}
      />
      <BottomBar />
    </>

  )
}