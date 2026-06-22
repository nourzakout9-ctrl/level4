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
// loading
// not sign in
// sign in without email verification
// sign in with email verification
export default function SignUp() {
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
  }
  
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
    if (!user.emailVerified) {
      return (
        <div>
          <Header />
          <main>
            <div>
              <p>we send you an email to verfiy your account</p>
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
    if (user.emailVerified) {
      navigate("/");
    }
  }

  if (!user) {
    return (
      <div>
        <Helmet>
          <title>SignUp</title>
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
              placeholder="enter your name"
              type="text"
            />
            <input
              onChange={(eo) => {
                setEmail(eo.target.value);
                // console.log(eo.target)
                // console.log(eo.target.value)
              }}
              required
              placeholder="enter emial"
              type="email"
            />
            <input
              onChange={(eo) => {
                setPassword(eo.target.value);
              }}
              required
              placeholder="enter password"
              type="password"
            />
            <button
              onClick={(eo) => {
                signUpBTN(eo)
              }}
            >
              Sign up
            </button>
            <p className="account">
              <Link to="/Signin">Sign in</Link>
            </p>
          </form>
        </main>
        <Footer />
      </div>
    );
  }
}
