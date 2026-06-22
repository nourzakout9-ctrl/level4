import Header from "../component/Header";
import Footer from "../component/Footer";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router";
import { auth } from "../firebase/Config";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import { useNavigate } from "react-router";
import "./SignIn.css";
import { sendPasswordResetEmail } from "firebase/auth";
import Model from "shared/Model";
export default function SingIn() {
  let navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorr, setErrorr] = useState(false);
  const [massegeError, setMassegeError] = useState("");
  const [resetEmail, setResetEmail] = useState(false);
  const [showModel, setShowModel] = useState(false);
  const [resetPassword, setResetPassword] = useState("");
  const signInBTN = (eo) => {
    eo.preventDefault();
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed in
        const user = userCredential.user;
        navigate("/");
        // console.log(user)
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        setErrorr(true);
        switch (errorCode) {
          case "auth/invalid-email":
            setMassegeError("Wrong Email");
            break;
          case "auth/invalid-credential":
            setMassegeError("Wrong Paasword");
            break;
          case "auth/too-many-requests":
            setMassegeError("try later..........");
            break;
          default:
            setMassegeError("Wrong");
        }
        console.log("errorCode");
      });
  };
  const resetPassBTN = (eo) => {
    eo.preventDefault();
    setResetEmail(true);
    sendPasswordResetEmail(auth, email)
      .then(() => {
        // Password reset email sent!
        console.log("Reset Email");
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.log(errorMessage);
      });
  };
  const closeModel = () => {
    setShowModel(false)
  }
  
  return (
    <div>
      <Helmet>
        <title>SignIn</title>
      </Helmet>
      <Header />
      <main>
        <form>
          <input
            onChange={(eo) => {
              setEmail(eo.target.value);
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
              signInBTN(eo);
            }}
          >
            Sign in
          </button>
          <p className="account">
            <Link to="/Signup">Sign up</Link>
          </p>
          {errorr && <p>{massegeError}</p>}
          <p
            className="reset-pass"
            onClick={() => {
              setShowModel(true)
            }}
          >
            reset password
          </p>
        </form>
        {showModel && (
        <Model closeModel={closeModel}>
           <input
              onChange={(eo) => {
                setResetPassword(eo.target.value);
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
              Reset password
            </button>
            {resetEmail && (
              <p className="reset-email">
                Please check your email to reset password
              </p>
            )} 
          </Model>
        )}
      </main>
      <Footer />
    </div>
  );
}
