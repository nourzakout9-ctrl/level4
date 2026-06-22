import Footer from '../components/Footer';
import Header from "../components/Header";
import Content from '../components/Content';
import { Helmet} from 'react-helmet-async';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from "../firebase/Config";
export default function Framework() {
      const [user, loading, error] = useAuthState(auth);
  let navigate = useNavigate();
  useEffect(() => {
    if(!user && !loading){
    navigate("/")
    }
      if(!user.emailVerified){
          navigate("/");
        }
  })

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
          <main><p>Error: {error.message}</p></main>  
            <Footer/>
          
          </div>
        );
      }
      if(user){
      
        if(user.emailVerified){
  return (
    <>
        <Helmet>
        <title>Framework Page</title>
      </Helmet>
<Header/>
<Content data="Framework"/>
  <Footer/>
</>
  )
        }
      }

}