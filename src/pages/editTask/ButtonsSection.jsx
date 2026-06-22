import { useCollection } from "react-firebase-hooks/firestore";
import { collection } from "firebase/firestore";
import { db } from "../../firebase/Config.js";

export default function ButtonsSection({user, id, deleteBTN}) {
    const [value, loading, error] = useCollection(collection(db, user.uid));
  
      if (loading) {
          return (
            <div>
              <main>
                <p>loading...</p>
              </main>
            </div>
          );
        }
        if (error) {
          return (
              <div>
              <main>
            <p>Error: {error.message}</p>
              </main>
            </div>
          );
        }
        if(value){
  return (
   <section>
          
          <div>
            <button className="delete" onClick={() => {
              deleteBTN()
                
            }
            }>Delete task</button>
          </div>
        </section>
  )
}
}