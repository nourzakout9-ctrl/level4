import Header from "../../component/Header.js";
import Footer from "../../component/Footer.js";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth, db } from "../../firebase/Config.js";
import { useEffect } from "react";
import "./Tasks.css";
import { useState } from "react";
import { doc, setDoc } from "firebase/firestore";
import TaskModel from "./TaskModel.jsx";
import AllTaskSection from "./AllTaskSection.jsx";
export default function Tasks() {
    const [user, loading, error] = useAuthState(auth);
  const [array, setArray] = useState([]);
  const [subTask, setSubTask] = useState("");
  const [title, setTitle] = useState("");
  const [showLoading, setShowLoading] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const addBTN = (eo) => {
    eo.preventDefault();
    if (!array.includes(subTask)){
    array.push(subTask);
    }
    console.log(array);
    setSubTask("");
  };
  const titleInput = (eo) => {
    setTitle(eo.target.value);
  };

  const detailsInput = (eo) => {
    setSubTask(eo.target.value);
  };
  const submitBTN = async (eo) => {
    eo.preventDefault();
    console.log("waiting");
    setShowLoading(true);
    const idTask = new Date().getTime();
    await setDoc(doc(db, user.uid, `${idTask}`), {
      id: idTask,
      titleTask: title,
      details: array,
      completed: false
    });
    console.log("done");
    setArray([]);
    setTitle("");
    setShowLoading(false);
    setShowModel(false);
    setShowMessage(true);
    setTimeout(() => {
      setShowMessage(false);
    }, 3000);
  };
  const closeModel = () => {
    setShowModel(false);
    setTitle("");
    setArray([]);
  };

  let navigate = useNavigate();
  useEffect(() => {
    if (!user && !loading) {
      navigate("/");
    }
    if (user) {
      if (!user.emailVerified) {
        navigate("/");
      }
    }
  });
  const [showModel, setShowModel] = useState(false);
  if (loading) {
    return (
      <div>
        <Header />
        <main>
          <p>loading...</p>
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
        <div>
          <Helmet>
            <title>Tasks Pges</title>
          </Helmet>
          <Header />
          <main className="task">
            <section className="layout">
              {/* filted data */}
              <section className="btn flex">
                <select id="options">
                  <option value="">All Tasks</option>
                  <option value="">Completed</option>
                  <option value="">Not Completed</option>
                </select>
                <button>Newest first</button>
                <button>Oldest fist</button>
                <button
                  className="mt"
                  onClick={() => {
                    setShowModel(true);
                  }}
                >
                  Add task <i className="fas fa-plus"></i>
                </button>
                {showModel && (
                  <TaskModel
                    closeModel={closeModel}
                    titleInput={titleInput}
                    detailsInput={detailsInput}
                    addBTN={addBTN}
                    submitBTN={submitBTN}
                    title={title}
                    subTask={subTask}
                    array={array}
                    showLoading={showLoading}
                  />
                )}
                <p
                  className="success-message"
                  style={{ right: showMessage ? "10vw" : "100vw" }}
                >
                  Task added successfully
                  <i className="fa-solid fa-check"></i>
                </p>
              </section>
              {/* all tasks */}
              <AllTaskSection user={user}/>
            </section>
          </main>
          <Footer />
        </div>
      );
    }
  }
}
