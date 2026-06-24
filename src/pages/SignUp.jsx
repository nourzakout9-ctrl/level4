import Header from "../component/Header";
import Footer from "../component/Footer";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router";
import { auth } from "../firebase/Config";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import { useNavigate } from "react-router";
import { updateProfile } from "firebase/auth";
import { useAuthState } from "react-firebase-hooks/auth";
import { sendEmailVerification } from "firebase/auth";
import { useTranslation } from "react-i18next";

// loading
// not sign in
// sign in without email verification
// sign in with email verification
export default function SignUp() {
  const { t } = useTranslation();
  const [user, loading, error] = useAuthState(auth);
  let navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userName, setUserName] = useState("");
  const signUpBTN = (eo) => {
    eo.preventDefault();
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed up
        const user = userCredential.user;
        sendEmailVerification(auth.currentUser).then(() => {
          // Email verification sent!
          console.log("sent email");
        });
        updateProfile(auth.currentUser, {
          displayName: userName,
          photoURL: "https://example.com/jane-q-user/profile.jpg",
        })
          .then(() => {
            // Profile updated!
            console.log("update done");
          })
          .catch((error) => {
            // An error occurred
            console.log("update fail");
          });
        navigate("/");
        console.log("success");
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.log("error");
        console.log(errorCode);
        console.log(errorMessage);
      });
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
          </p>{" "}
        </main>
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
      navigate("/");
    }
  }

  if (!user) {
    return (
      <div>
        <Helmet>
          <title>{t("signupTitle")}</title>
        </Helmet>
        <Header />
        <main>
          <form>
            <p>{t("createAccount")}</p>
            <input
              onChange={(eo) => {
                setUserName(eo.target.value);
              }}
              required
              placeholder={t("enterName")}
              type="text"
            />
            <input
              onChange={(eo) => {
                setEmail(eo.target.value);
                // console.log(eo.target)
                // console.log(eo.target.value)
              }}
              required
              placeholder={t("enterEmail")}
              type="email"
            />
            <input
              onChange={(eo) => {
                setPassword(eo.target.value);
              }}
              required
              placeholder={t("enterPassword")}
              type="password"
            />
            <button
              onClick={(eo) => {
                signUpBTN(eo);
              }}
            >
              {t("signUp")}
            </button>
            <p className="account">
              <Link to="/Signin">{t("signIn")}</Link>
            </p>
          </form>
        </main>
        <Footer />
      </div>
    );
  }
}
