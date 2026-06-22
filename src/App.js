import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import Basics from "./pages/Basics";
import Frame from "./pages/Frameworks";
import Tasks from "./pages/task/Tasks.jsx";
import Signin from "./pages/SingIn.jsx";
import Signup from "./pages/SignUp";
import { useContext, useEffect } from "react";
import Data from "./context/Data";
import Error404 from "./pages/Error404.jsx";
import EditTask from "./pages/editTask/EditTask.jsx";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    errorElement: <Error404/>,
  },
  {
    path: "/Basics",
    element: <Basics />,
  },
  {
    path: "/Frameworks",
    element: <Frame />,
  },
  {
    path: "/Tasks",
    element: <Tasks />,
  },
  {
    path: "/Signin",
    element: <Signin />,
  },
  {
    path: "/Signup",
    element: <Signup />,
  },
  {
    path: "/edit-task/:stringId",
    element: <EditTask />,
  },
  {
    path: "*",
    element: <Error404 />,
  },
]);
function App() {
  const { theme } = useContext(Data);
  useEffect(() => {
    document.body.className = theme;
    document.documentElement.className = theme;
  }, [theme]);

  return (
    <div className={`${theme}`}>
      <RouterProvider router={router} />
    </div>
  );
}

export default App;