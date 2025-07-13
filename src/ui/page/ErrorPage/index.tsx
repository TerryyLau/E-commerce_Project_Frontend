import TopNavBar from "../../component/TopNavBar";
import photo from "./photo/error.png"

export default function ErrorPage() {
  return (
    <>
      <TopNavBar />
      <div className="d-flex justify-content-center align-items-centre">
        <img
          style={{height: "500px", width: "500px"}}
          src={photo}
        />
      </div>

    </>
  )
}