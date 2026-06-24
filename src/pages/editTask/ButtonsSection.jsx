import { useCollection } from "react-firebase-hooks/firestore";
import { collection } from "firebase/firestore";
import { db } from "../../firebase/Config.js";
import { useTranslation } from "react-i18next";

export default function ButtonsSection({ user, id, deleteBTN }) {
  const { t } = useTranslation();

  const [value, loading, error] = useCollection(collection(db, user.uid));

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
      <section>
        <div>
          <button className="delete" onClick={deleteBTN}>
            {t("deleteTask")}
          </button>
        </div>
      </section>
    );
  }
}