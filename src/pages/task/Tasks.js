import Footer from "../../components/Footer";
import { Helmet } from "react-helmet-async";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth, db } from "../../firebase/Config";
import Header from "../../components/Header";
import "./Tasks.css";
import Model from "shared/Model";
import { doc, setDoc } from "firebase/firestore";
import ReactLoading from "react-loading";
import TaskModel from "./TaskModel";
export default function Tasks() {
  const [array, setArray] = useState([]);
  const [title, setTitle] = useState("");
  const [showLoading, setShowLoading] = useState(false);
  const [showLMessage, setShowLMessage] = useState(false);
  const [subTask, setSubTask] = useState("");
  const addBTN = (eo) => {
    eo.preventDefault();
    array.push(subTask);
    console.log(array);
    setSubTask("");
  };
  const closeModel = () => {
    setShowModel(false);
  };
  const titleInput = (eo) => {
    setTitle(eo.target.value);
  };
  const datailsInput = (eo) => {
    setSubTask(eo.target.value);
  };
  const submitBTN = async (eo) => {
    eo.preventDefault();
    setShowLoading(true);
    const idTask = new Date().getTime();
    await setDoc(doc(db, user.uid, `${idTask}`), {
      id: idTask,
      titleTask: title,
      details: array,
    });
    setShowLoading(false);
    setArray([]);
    setTitle("");
    setShowModel(false);
    setShowLMessage(true);
    setTimeout(() => {
      setShowLMessage(false);
    }, 5000);

    console.log("done");
  };

  const [user, loading, error] = useAuthState(auth);
  console.log(user);
  let navigate = useNavigate();
  useEffect(() => {
    if (!user && !loading) {
      navigate("/");
    }
    if (!user.emailVerified) {
      navigate("/");
    }
  });
  const [showModel, setShowModel] = useState(false);

  if (loading) {
    return (
      <div>
        <Header />
        <main>
          <p>Loading..............</p>
        </main>
        <Footer />
      </div>
    );
  }
  if (error) {
    return (
      <div>
        <Header />
        <main>
          <p>Error: {error.message}</p>
        </main>
        <Footer />
      </div>
    );
  }
  if (user) {
    if (user.emailVerified) {
      return (
        <>
          <Helmet>
            <title>Tasks Page</title>
          </Helmet>
          <Header />
          <main className="task">
            <section className="layout">
              {/* filtered data */}
              <section className="btns flex">
                <select id="options">
                  <option value="">All Tasks</option>
                  <option value="">Completed</option>
                  <option value="">Not Completed</option>
                </select>
                <button>Newest first</button>
                <button>Oldest first</button>
                <button
                  className="add-task"
                  onClick={() => {
                    setShowModel(true);
                  }}
                >
                  Add Task <i className="fa-solid fa-plus"></i>
                </button>
                {showModel && (
                  <TaskModel
                    closeModel={closeModel}
                    datailsInput={datailsInput}
                    titleInput={titleInput}
                    submitBTN={submitBTN}
                    addBTN={addBTN}
                    title={title}
                    subTask={subTask}
                    array={array}
                    showLoading={showLoading}
                  />
                )}
                <p
                  className="success-message"
                  style={{ right: showLMessage ? "10vw" : "100vw" }}
                >
                  Task added successfully <i className="fa-solid fa-check"></i>
                </p>
              </section>

              <section className="tasks-wrapper">
                {/* all tasks */}
                <section className="flex all-task">
                  <article dir="auto" className="one-task">
                    <Link to="/edit-task">
                      <h2>New Tasks</h2>
                      <ul>
                        <li>Sub task1</li>
                        <li>Sub task2</li>
                        <p className="time">a day ago</p>
                      </ul>
                    </Link>
                  </article>
                </section>
              </section>
            </section>
          </main>
          <Footer />
        </>
      );
    }
  }
}