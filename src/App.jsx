import { BrowserRouter,Route, Routes } from "react-router-dom";
import Login from "./login";
import Edraft from "./edraft";

export default function App(){
    return(<>

    <BrowserRouter>
    <Routes>
        <Route path="/" element={<Login/>}/>
        <Route path="/edraft" element={<Edraft/>}/>
    </Routes>
    </BrowserRouter>
    </>);
}