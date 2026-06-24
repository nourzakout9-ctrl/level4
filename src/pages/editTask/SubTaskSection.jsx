import { useDocument } from "react-firebase-hooks/firestore";
import { db } from "../../firebase/Config.js";
import Moment from "react-moment";
import { useState } from "react";
import { arrayUnion, doc, updateDoc } from "firebase/firestore";
import { useTranslation } from "react-i18next";

export default function SubTaskSection({
  user,
  id,
  completedCheckbox,
  trashIcon,
}) {
  const { t } = useTranslation();

  const [value, loading, error] = useDocument(doc(db, user.uid, id));
  const [showAddTask, setShowAddTask] = useState(false);
  const [subTask, setSubTask] = useState("");

  if (loading) {
    return (
      <div>
        <main>
          <p>{t("loading")}</p>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <main>
          <p>
            {t("error")}: {error.message}
          </p>
        </main>
      </div>
    );
  }

  if (value) {
    return (
      <section className="sub-task mtt">

        {/* time + checkbox */}
        <div className="parent-time">
          <p className="time">
            {t("tasks.created")}:{" "}
            <Moment fromNow date={value.data().id} />
          </p>

          <div>
            <input
              onChange={completedCheckbox}
              checked={value.data().completed}
              id="checkbox"
              type="checkbox"
            />
            <label htmlFor="checkbox">
              {t("completed")}
            </label>
          </div>
        </div>

        {/* sub tasks list */}
        <ul>
          {value.data().details.map((item, index) => (
            <li key={index} className="card-task flex">
              <p>{item}</p>
              <i
                onClick={() => trashIcon(item)}
                className="fas fa-trash"
              ></i>
            </li>
          ))}
        </ul>

        {/* add task form */}
        {showAddTask && (
          <form style={{ flexDirection: "row" }} className="add-new-task">

            <input
              onChange={(eo) => setSubTask(eo.target.value)}
              className="add-task"
              type="text"
              value={subTask}
              placeholder={t("subTaskPlaceholder")}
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
              {t("add")}
            </button>

            <button
              className="cancel"
              onClick={(eo) => {
                eo.preventDefault();
                setShowAddTask(false);
              }}
            >
              {t("cancel")}
            </button>

          </form>
        )}

        {/* add more button */}
        <div className="add-more">
          <button
            className="add-more-btn mt"
            onClick={() => setShowAddTask(true)}
          >
            {t("addMore")} <i className="fas fa-plus"></i>
          </button>
        </div>

      </section>
    );
  }
}