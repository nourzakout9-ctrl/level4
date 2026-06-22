import Home from "./pages/Home";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Basic from './pages/Basic';
import Framework from "./pages/Framework";
import Tasks from "./pages/task/Tasks";
import Singin from "./pages/SignIn";
import Singup from "./pages/SignUp";
import Error404 from "./pages/Error404";
import {useContext } from "react";
import Data from "./context/Data";
import EditTask from "pages/editTask/EditTask";

const router = createBrowserRouter([
    {
    path: "/Signin",
    element: <Singin />,
  },
    {
    path: "/Signup",
    element: <Singup />,
  },
  {
    path: "/",
    element: <Home />,
    errorElement: <Error404/>,
  },
  {
    path: "/Basic",
    element: <Basic />,
  },
  {
    path: "/Framework",
    element: <Framework />,
  },
  {
    path: "/Tasks",
    element: <Tasks/>,
  },
    {
    path: "/edit-task",
    element: <EditTask/>,
  },
  {
    path: "*",
    element: <Error404/>,
  },
]);
function App() {
    const {theme} = useContext(Data);

  return (
<div className={`${theme}`}>
    <RouterProvider router={router} />
</div>
  
  );
}

export default App;