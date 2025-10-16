import { createBrowserRouter } from "react-router";
import Layouts from "../Routerlayouts/Layouts";
import Home from "../Pages/Home/Home/Home";

export const router = createBrowserRouter([
  {
    path: "/",
    Component:Layouts,
    children:[
    {
      index:true, Component:Home,
    },
    {
      
    }
   ]
  },
]);