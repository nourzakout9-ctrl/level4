import { Link } from "react-router-dom";
import { useCollection } from "react-firebase-hooks/firestore";
import { collection, limit, orderBy, query, where} from "firebase/firestore";
import { db } from "../../firebase/Config.js";
import Moment from "react-moment";
import { useState } from "react";
export default function AllTaskSection({ user }) {
  const allTask = query(collection(db, user.uid), orderBy("id"));
  const completedTask = query(collection(db, user.uid), where("completed", "==", true));
  const notcompletedTask = query(collection(db, user.uid), where("completed", "==", false));
  const [data, setData] = useState(
    allTask
  );
  const [value, loading, error] = useCollection(
    data
  );
  const [fullOpacity, setFullOpacity] = useState(false);
  const [selectValue, setSelectValue] = useState("a");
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
      <div>
        <section className="btn flex">
          <select value={selectValue} onChange={(eo) => {
            console.log(eo.target.value)
            if (eo.target.value === "a"){
              setFullOpacity(false);
              setSelectValue("a");
              setData(allTask)
            } else if (eo.target.value === "b"){
              setSelectValue("b");
              setData(completedTask);
            }else if (eo.target.value === "c"){
              setSelectValue("c");
              setData(notcompletedTask);
            }
          }
          }
          id="options">
            <option value="a">All Tasks</option>
            <option value="b">Completed</option>
            <option value="c">Not Completed</option>
          </select>
      { selectValue === "a" && <div>
            <button style={{opacity:fullOpacity? 1 : 0.5}}
             onClick={() => {
                setFullOpacity(true);
            setData(query(collection(db, user.uid), orderBy("id","desc")))
            }
            }>Newest first</button>
            <button  style={{opacity:fullOpacity? 0.5 : 1}}
            onClick={() => {
              setFullOpacity(false);
              setData(query(collection(db, user.uid), orderBy("id","asc")))
            }
            }>Oldest fist</button>
        </div>}
        </section>
        <section className="all-task">
          {value.docs.length === 0 && (
            <h1>Congratuations! You have completed your task</h1>
          )}
          {value.docs.map((item) => {
            return (
              <article key={item.id} dir="auto" className="one-task">
                <Link className="task-link" to={`/edit-task/${item.data().id}`}>
                  <h2>{item.data().titleTask}</h2>
                  <ul>
                    {item.data().details.map((item, index) => {
                      if (index < 2) {
                        return <li key={index}>{item}</li>;
                      }
                    })}
                  </ul>
                  <p className="time">
                    <Moment fromNow date={item.data().id} />
                  </p>
                </Link>
              </article>
            );
          })}
        </section>
      </div>
    );
  }
}