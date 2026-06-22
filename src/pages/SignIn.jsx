import Footer from "../components/Footer";
import Header from "../components/Header";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/Config";
import { useState } from "react";
import { useNavigate } from "react-router";
import "./SignIn.css";
import { sendPasswordResetEmail } from "firebase/auth";
export default function SignIn() {
  let navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorr, setErrorr] = useState(false);
  const [MessageErrorr, setMessageErrorr] = useState("");
  const [resetEmail, setResetEmail] = useState(false);
  const [showModel, setShowModel] = useState(false);
  const [rsestPassword, setRsestPassword] = useState("");

  const signInBTN = (eo) => {
    eo.preventDefault();
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed in
        const user = userCredential.user;
        navigate("/");
        // ...
        console.log(user);
        console.log("sign in");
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
          default:
            setMessageErrorr("error");
        }
      });
  };

  const resetPassBTN = (eo) => {
    eo.preventDefault();

    sendPasswordResetEmail(auth, rsestPassword)
      .then(() => {
        // Password reset email sent!
        setResetEmail(true);
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.log(errorMessage);
        console.log(errorCode);
      });
  };

  return (
    <div>
      <Helmet>
        <title>Sign In Page</title>
      </Helmet>
      <Header />
      <main>
        <form>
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
              signInBTN(eo);
            }}
          >
            Sign in
          </button>
          <p className="account">
            <Link to="/Signup">Sin Up</Link>
          </p>
          {errorr && <p>{MessageErrorr}</p>}
          <p
            className="reset-pass"
            onClick={() => {
              setShowModel(true);
            }}
          >
            reset password
          </p>
        </form>
{showModel &&   
<div className="parent-model">
  <form className={`model`}>
            <div
              className="close"
              onClick={() => {
              setShowModel(false);
              }}
            >
              X
            </div>
            <input
              onChange={(eo) => {
                setRsestPassword(eo.target.value);
              }}
              required
              placeholder="email:"
              type="email"
            />
            <button
              onClick={(eo) => {
                resetPassBTN(eo);
              }}
            >
              Reset Password
            </button>
            {resetEmail && (
              <p className="reset-email">
                Please check your email to reset your password
              </p>
            )}
          </form>
</div>
        }
      </main>
      <Footer />
    </div>
  );
}