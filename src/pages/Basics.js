import Header from "../component/Header";
import Footer from "../component/Footer";
import { Helmet } from "react-helmet-async";
import { useEffect } from "react";
import { useNavigate } from "react-router";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase/Config.js";
import Moment from "react-moment";
import { deleteUser } from "firebase/auth";
import { useTranslation } from "react-i18next";

export default function Basics() {
    const { t, i18n } = useTranslation();

  const [user, loading, error] = useAuthState(auth);
  let navigate = useNavigate();
  useEffect(() => {
    if (!user && !loading) {
      navigate("/");
    }
      if(user){
          if(!user.emailVerified){
          navigate("/")
        }
      }
  });
  const deleteBTN = () => {
      deleteUser(user).then(() => {
  // User deleted.
  console.log("User deleted.")
}).catch((error) => {
  // An error ocurred
  console.log(error)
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
  if(user.emailVerified){
      return (
      <div>
        <Helmet>
          <title>Basic Pges</title>
          <meta name="description" content="Basic Pges" />
        </Helmet>
        <Header />
        <main>
          <div className="basic-page">
            <p>
              welcome {user.displayName} 
            </p>
            <p>Email: {user.email}</p>
            <p>
              Last sign in:
              <Moment fromNow date={user.metadata.lastSignInTime} />
            </p>
            <p>
              Account created:
              <Moment fromNow date={user.metadata.creationTime} />
            </p>
            <button className="delete"
            onClick={() => {
            deleteBTN()
            }
            }
            >{t("deleteAccount")}</button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }
  }
}