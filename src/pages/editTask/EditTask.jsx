import "./EditTask.css";
import Header from "../../component/Header";
import Footer from "../../component/Footer";
import { Helmet } from "react-helmet-async";
import { auth } from "../../firebase/Config.js";
import { useAuthState } from "react-firebase-hooks/auth";
import TitleSection from "./TitleSection";
import SubTaskSection from "./SubTaskSection";
import ButtonsSection from "./ButtonsSection";
import { useParams, useNavigate } from "react-router";
import { db } from "../../firebase/Config.js";
import { arrayRemove, deleteDoc, doc, updateDoc } from "firebase/firestore";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const EditTask = () => {
  const { t } = useTranslation();

  let navigate = useNavigate();
  const [user, loading, error] = useAuthState(auth);
  let { stringId } = useParams();
  const [showData, setShowData] = useState(false);

  const titleInput = async (eo) => {
    await updateDoc(doc(db, user.uid, stringId), {
      titleTask: eo.target.value,
    });
  };

  const completedCheckbox = async (eo) => {
    await updateDoc(doc(db, user.uid, stringId), {
      completed: eo.target.checked,
    });
  };

  const trashIcon = async (item) => {
    await updateDoc(doc(db, user.uid, stringId), {
      details: arrayRemove(item),
    });
  };

  const deleteBTN = async () => {
    setShowData(true);

    await deleteDoc(doc(db, user.uid, stringId));
    navigate("/Tasks", { replace: true });
  };

  if (loading) {
    return (
      <div>
        <Header />
        <main>
          <p>{t("loading")}</p>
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
          <p>
            {t("error")}: {error.message}
          </p>
        </main>
        <Footer />
      </div>
    );
  }

  if (user) {
    return (
      <div>
        <Helmet>
          <title>{t("editTaskTitle")}</title>
        </Helmet>

        <Header />

        {showData ? (
          <main>
            <p>{t("waitingDelete")}</p>
          </main>
        ) : (
          <div className="edit-task">
            {/* title */}
            <TitleSection user={user} id={stringId} titleInput={titleInput} />

            {/* sub task */}
            <SubTaskSection
              user={user}
              id={stringId}
              completedCheckbox={completedCheckbox}
              trashIcon={trashIcon}
            />

            {/* buttons */}
            <ButtonsSection user={user} id={stringId} deleteBTN={deleteBTN} />
          </div>
        )}

        <Footer />
      </div>
    );
  }
};

export default EditTask;
