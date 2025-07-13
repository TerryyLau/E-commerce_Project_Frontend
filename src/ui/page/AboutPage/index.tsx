import TopNavBar from "../../component/TopNavBar";
import AboutUsContainer from "./component/AboutUsContainer.tsx";
import MenuBar from "../../component/MenuBar";
import BottomBar from "../../component/BottomBar";
import {useEffect} from "react";

export default function AboutPage() {

  useEffect(() => {
    window.scrollTo(0, 0);
  },[]);

  return (
    <>
      <MenuBar />
      <TopNavBar />
      <AboutUsContainer />
      <BottomBar />
    </>
  )
}