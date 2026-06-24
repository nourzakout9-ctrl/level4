import Header from "../component/Header.js";
import Footer from "../component/Footer.js";
import Content from "../component/Content.js";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase/Config.js";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

export default function Frameworks() {
  const { t } = useTranslation();
  const [user, loading, error] = useAuthState(auth);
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
  if (loading) {
    return (
      <div>
        <Header />
        <main>
          <p>{t("loading")}</p>{" "}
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
          </p>{" "}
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
            <title>{t("frameworkTitle")}</title>{" "}
          </Helmet>
          <Header />
          <Content data={t("frameworkTitle")} />
          <Footer />
        </div>
      );
    }
  }
}
