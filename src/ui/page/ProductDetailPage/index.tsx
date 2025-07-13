import ProductDetailContainer from "./component/ProductDetailContainer.tsx";
import TopNavBar from "../../component/TopNavBar";
import MenuBar from "../../component/MenuBar";
import {useEffect} from "react";
import BottomBar from "../../component/BottomBar";

export default function ProductDetailPage() {

  useEffect(() => {
    window.scrollTo(0, 0);
  },[]);

  return (
    <>
      <MenuBar />
      <TopNavBar/>
      <ProductDetailContainer />
      <BottomBar />
    </>
  )
}