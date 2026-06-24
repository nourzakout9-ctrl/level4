import Header from "../component/Header";
import Footer from "../component/Footer";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase/Config.js";
import { Link } from "react-router";
import { sendEmailVerification } from "firebase/auth";
import { useTranslation } from "react-i18next";

export default function Home() {
  const { t } = useTranslation();
  const [user, loading, error] = useAuthState(auth);
  console.log(user);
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
          </p>{" "}
        </main>
        <Footer />
      </div>
    );
  }
  if (!user) {
    return (
      <div>
        <Header />
        <main className="auth">
          <p>
            <Link to="/Signin">{t("enterSignIn")}</Link>
          </p>
        </main>{" "}
        <Footer />
      </div>
    );
  }
  if (user) {
    if (!user.emailVerified) {
      return (
        <div>
          <Header />
          <main>
            <div>
              <p>{t("verifyEmail")}</p>
              <button
                className="delete"
                onClick={() => {
                  sendEmailVerification(auth.currentUser).then(() => {
                    // Email verification sent!
                    console.log("sent again");
                  });
                }}
              >
                {t("sendAgain")}
              </button>
            </div>
          </main>
          <Footer />
        </div>
      );
    }
    if (user.emailVerified) {
      return (
        <div>
          <Header />
          <main className="hero-section">
            <div className="hero-text">
              <h2>{t("heroTitle")}</h2>
              <p>{t("heroDesc")}</p>
              <a href="www" className="hero-btn">
                {t("startLearning")}
              </a>
            </div>
            <img
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1600&auto=format&fit=crop"
              alt=""
              className="hero-img"
            />
          </main>
          <Footer />
        </div>
      );
    }
  }
}
