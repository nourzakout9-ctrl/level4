import { useCollection } from "react-firebase-hooks/firestore";
import { collection } from "firebase/firestore";
import { db } from "../../firebase/Config.js";
import { useParams } from "react-router-dom";
export default function TitleSection({user, id}) {
    const [value, loading, error] = useCollection(collection(db, user.uid));

      console.log(id);
  return (
  <section className="title center">
          <h1>
            <input
              defaultValue={"React.js"}
              className="title-input center"
              type="text"
            />
            <i className="fas fa-edit"></i>
          </h1>
        </section>
  )
}
