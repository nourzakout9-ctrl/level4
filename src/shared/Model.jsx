import "./Model.css"
import { Helmet } from "react-helmet-async";
export default function Model( {closeModel, children} ) {
  return (
  <div className="parent-model">
    <Helmet>
            <title>Model</title>
          </Helmet>
            <form className={`model`}>
            <div
              className="close"
              onClick={() => {
                closeModel()
              }}
            >
              X
            </div>
            {children}
          </form>
        </div>
  )
}
