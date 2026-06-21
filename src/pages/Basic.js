import Footer from "../components/Footer";
import Header from "../components/Header";
import { Helmet } from "react-helmet-async";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase/Config";
import Moment from "react-moment";
import { deleteUser } from "firebase/auth";

export default function Basic() {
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

  const deleteBTN = () => {
    deleteUser(user)
      .then(() => {
        // User deleted.
        console.log("User deleted");
      })
      .catch((error) => {
        // An error ocurred
        // ...
        console.log(error);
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
    if (user.emailVerified) {
      return (
        <>
          <Helmet>
            <title>Basic Page</title>
            <meta name="description" content="Basic Page" />
          </Helmet>
          <Header />
          <main>
            <div className="basic-page">
              <p>User Name: {user.displayName}</p>
              <p>Email: {user.email}</p>
              <p>
                Account Created:
                <Moment
                  className="moment-text"
                  fromNow
                  date={user.metadata.creationTime}
                />
              </p>
              <p>
                Last sign in:{" "}
                <Moment
                  className="moment-text"
                  fromNow
                  date={user.metadata.lastSignInTime}
                />
              </p>
              <button
                className="delete"
                onClick={() => {
                  deleteBTN();
                }}
              >
                Delete Acconut
              </button>
            </div>
          </main>
          <Footer />
        </>
      );
    }
  }
}
