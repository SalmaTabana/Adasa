import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../mainpage/Home";
import Blog from "../blog/Blog";
import Notfound from "../notfound/Notfound";
import Pdetail from "../postdetail/Pdetail";

const rounting =createBrowserRouter([
    {path:"/",element:<App /> ,children:[
        {index: true,element:<Home />},
        {path:"blog",element:<Blog />},
        {path:"*",element:<Notfound />},
        {path:"Pdetail/:slug",element:<Pdetail />}
    ]}
])
export default rounting