import Footer from '../components/Footer';
import Header from "../components/Header";
import { Helmet} from 'react-helmet-async';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from "../firebase/Config";
import { Link } from "react-router";
import { sendEmailVerification } from "firebase/auth";

//loading
//not sign in
//sign in without email verification
//sign in && email verification 
export default function Home() {
    const [user, loading, error] = useAuthState(auth);
if (loading) {
    return (
      <div>
<Header/>
      <main><p>Loading..............</p></main>  
        <Footer/>
      </div>
    );
  }
  if (error) {
    return (
      <div>
        <Header/>
      <main><p>Error: {error}</p></main>  
        <Footer/>
      
      </div>
    );
  }
  if(!user){
  return(
    <div>
      <Header/>
  <main className='auth'>
    <p><Link to="/Signin">Sign in</Link> to continue</p>
    </main>
      <Footer/>
    </div>
);
  }
 if(user){
  if(!user.emailVerified){
      return (
          <div>
            <Header/>
            <main>
              <div>
                <p>we send you an email to verify your account</p>
                <button className="delete"
                onClick={() => {
                  sendEmailVerification(auth.currentUser)
  .then(() => {
    // Email verification sent!
  console.log("sent again")
  });

                }
                }>Send again</button>
              </div>
            </main>
            <Footer/>
          </div>
          );
  }
  if(user.emailVerified){
  return (
      <div>
          <Helmet>
        <title>Home Page</title>
      </Helmet>
  <Header/>
{user &&   <main className="hero-section">
    <div className="hero-text">
      <h2>Start your journey with Web Development</h2>
      <p>Learn step-by-step and build real projects.</p>
      <a href="www" className="hero-btn">
        Start Learning
      </a>
    </div>
    <img
      src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1600&auto=format&fit=crop"
      alt=""
      className="hero-img"
    />
  </main>}

  <Footer/>
</div>
  )
  }
 }


}
