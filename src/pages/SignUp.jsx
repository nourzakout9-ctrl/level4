import Footer from "../components/Footer";
import Header from "../components/Header";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/Config";
import { useState } from "react";
import { useNavigate } from "react-router";
import { updateProfile } from "firebase/auth";
import { useAuthState } from "react-firebase-hooks/auth";
import { sendEmailVerification } from "firebase/auth";
import { useEffect } from "react";
//loading
//not sign in
//sign in without email verification
//sign in && email verification
export default function SignUp() {
  const [user, loading, error] = useAuthState(auth);
  let navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userName, setUserName] = useState("");
  const [errorr, setErrorr] = useState(false);
  const [MessageErrorr, setMessageErrorr] = useState("");
  useEffect(() => {
    if (user) {
      if (user.emailVerified) {
        navigate("/");
      }
    }
  });

  const signUpBTN = (eo) => {
    eo.preventDefault();
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed up
        const user = userCredential.user;
        sendEmailVerification(auth.currentUser).then(() => {
          // Email verification sent!
          // ...
          console.log("email send");
        });
        updateProfile(auth.currentUser, {
          displayName: userName,
          photoURL: "https://example.com/jane-q-user/profile.jpg",
        })
          .then(() => {
            // Profile updated!
            // ...
            console.log("update done");
          })
          .catch((error) => {
            // An error occurred
            console.log("update fail");
          });
        navigate("/");
        // ...
        console.log(user);
        console.log("success");
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.log(errorMessage)
        setErrorr(true);
        switch (errorCode) {
          case "auth/invalid-email":
            setMessageErrorr("wrong email");
            break;
          case "auth/invalid-credential":
            setMessageErrorr("wrong password");
            break;
          case "auth/too-many-requests":
            setMessageErrorr("try later!");
            break;
          case "auth/missing-password":
            setMessageErrorr("enter password");
            break;
          case "auth/weak-password":
            setMessageErrorr("weak password");
            break;
          default:
            setMessageErrorr("error");
        }
      });
  };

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
          <p>Error: {error}</p>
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
              <p>we send you an email to verify your account</p>
              <button
                className="delete"
                onClick={() => {
                  sendEmailVerification(auth.currentUser).then(() => {
                    // Email verification sent!
                    console.log("sent again");
                  });
                }}
              >
                Send again
              </button>
            </div>
          </main>
          <Footer />
        </div>
      );
    }
  }
  if (!user) {
    return (
      <div>
        <Helmet>
          <title>Sign Up Page</title>
        </Helmet>
        <Header />
        <main>
          <form>
            <p>Create a new account</p>
            <input
              onChange={(eo) => {
                setUserName(eo.target.value);
              }}
              required
              placeholder="user name"
              type="text"
            />
            <input
              onChange={(eo) => {
                setEmail(eo.target.value);
              }}
              required
              placeholder="email"
              type="email"
            />
            <input
              onChange={(eo) => {
                setPassword(eo.target.value);
              }}
              required
              placeholder="password"
              type="password"
            />
            <button
              onClick={(eo) => {
                signUpBTN(eo);
              }}
            >
              Sign up
            </button>
            <p className="account">
              <Link to="/Signin">Sin In</Link>
            </p>
            {errorr && <p>{MessageErrorr}</p>}
          </form>
        </main>
        <Footer />
      </div>
    );
  }
}
