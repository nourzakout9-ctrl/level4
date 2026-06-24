import { useDocument } from "react-firebase-hooks/firestore";
import { db } from "../../firebase/Config.js";
import Moment from "react-moment";
import { useState } from "react";
import { arrayUnion, doc, updateDoc } from "firebase/firestore";

export default function SubTaskSection({
  user,
  id,
  completedCheckbox,
  trashIcon,
}) {
  const [value, loading, error] = useDocument(doc(db, user.uid, id));
  const [showAddTask, setShowAddTask] = useState(false);
  const [subTask, setSubTask] = useState("");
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
      <section className="sub-task mtt">
        <div className="parent-time">
          <p className="time">
            Created: <Moment fromNow date={value.data().id} />
          </p>
          <div>
            <input
              onChange={async (eo) => {
                completedCheckbox(eo);
              }}
              checked={value.data().completed}
              id="checkbox"
              type="checkbox"
            />
            <label htmlFor="checkbox">Completed </label>
          </div>
        </div>

        <ul>
          {value.data().details.map((item, index) => {
            return (
              <li key={index} className="card-task flex">
                <p> {item} </p>
                <i
                  onClick={() => {
                    trashIcon(item);
                  }}
                  className="fas fa-trash"
                ></i>
              </li>
            );
          })}
        </ul>
        {showAddTask && (
          <form
            style={{ flexDirection: "row" }}
            className="add-new-task"
          >
            <input
              onChange={(eo) => {
                setSubTask(eo.target.value);
              }}
              className="add-task"
              type="text"
              value={subTask}
            />
          
            <button
              className="add"
              onClick={async (eo) => {
                eo.preventDefault();
                if (subTask.trim() === "") return;
                await updateDoc(doc(db, user.uid, id), {
                  details: arrayUnion(subTask),
                });
                setSubTask("");
                setShowAddTask(false);
              }}
            >
              Add
            </button>
              <button
              className="cancel"
              onClick={(eo) => {
                eo.preventDefault();
                setShowAddTask(false);
              }}
            >
              Cancle
            </button>
          </form>
        )}
        <div className="add-more">
          <button
            className="add-more-btn mt"
            onClick={() => {
              setShowAddTask(true);
            }}
          >
            Add more <i className="fas fa-plus"></i>
          </button>
        </div>
      </section>
    );
  }
}