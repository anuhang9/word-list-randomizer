import { NavLink, Route, Routes } from "react-router-dom";
import { HomePage } from "./pages/home-page";
import { SavePage } from "./pages/save-page";
import { Bookmark, House } from 'lucide-react';

function App() {
  return (
    <>
      <div className="flex flex-col min-h-screen items-center">
        <div className="flex my-5">
          <NavLink className={({isActive})=>isActive ? "m-2 cursor-pointer flex items-center  justify-center bg-black rounded-md text-white font-semibold p-2 w-56" : "m-2 cursor-pointer flex items-center  justify-center rounded-md text-black font-semibold p-2 w-56 border-2 border-black"} to={'/'}><House/> Home</NavLink>
          <NavLink className={({isActive})=>isActive ? "m-2 cursor-pointer flex items-center  justify-center bg-black rounded-md text-white font-semibold p-2 w-56" : "m-2 cursor-pointer flex items-center  justify-center rounded-md text-black font-semibold p-2 w-56 border-2 border-black"} to={'save'}><Bookmark/> Save Items</NavLink>
        </div>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/save" element={<SavePage />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
