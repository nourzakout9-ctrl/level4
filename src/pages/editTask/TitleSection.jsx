import { useDocument } from "react-firebase-hooks/firestore";
import { db } from "../../firebase/Config.js";
import { doc} from "firebase/firestore";
import { useRef } from "react";
export default function TitleSection({ user, id, titleInput }) {
  const [value, loading, error] = useDocument(doc(db, user.uid, id));
    const inputElement = useRef(null);
  if (loading) {
    return (
      <div>
        <main>
          <p>loading...</p>
        </main>
      </div>
    );
  }
  if (error) {
    return (
      <div>
        <main>
          <p>Error: {error.message}</p>
        </main>
      </div>
    );
  }
  if (value) {
    return (
      <section className="title center">
        <h1>
          <input ref={inputElement}
          style={{textDecoration:value.data().completed? "line-through wavy red": null}}
            defaultValue={value.data().titleTask}
            className="title-input center"
            type="text"
            onChange={async (eo) => {
              titleInput(eo);
            }}
          />
          <i className="fas fa-edit" onClick={() => {
            inputElement.current.focus()
          }
          }></i>
        </h1>

      </section>
    );
  }
}