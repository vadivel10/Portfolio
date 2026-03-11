import {Link} from "react-router-dom"
import { useState } from "react";
import Home from "./Home"
import About from "./About"
import Skill from "./Skill"
import Portfolio from "./Portfolio"
import Contact from "./Contact"


function Header(){
    const[menuopen,setmenuopen]=useState(false);
    return(
    <>
    <header className=" text-white bg-black md:flex p-5 gap-5 items-center justify-around border-2 ">
        <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold text-orange-400"><Link to="/">PORTFOLIO</Link></h1>  

        <div className="md:hidden">
            <button onClick={()=>setmenuopen(!menuopen)}>
                <i class="fa-solid fa-bars"></i>
            </button>

        </div>
        </div>
        <nav
        className={`${menuopen? "flex": "hidden"} flex-col gap-5 md:flex md:flex-row`}>
            <ul className="flex flex-col md:flex-row  gap-7 font-bold ">
                 <h1></h1>
                <li className="hover:border-b-2 hover:border-yellow-600 hover:rounded-xl p-2"><Link to="/home">HOME</Link></li>
                <li className="hover:border-b-2 hover:border-yellow-600 hover:rounded-xl p-2"><Link to="/about">ABOUT</Link></li>
                <li className="hover:border-b-2 hover:border-yellow-600 hover:rounded-xl p-2"><Link to="/skill">SKILL</Link></li>
                <li className="hover:border-b-2 hover:border-yellow-600 hover:rounded-xl p-2"><Link to="/portfolio">PORTFOLIO</Link></li>
                <li className="hover:border-b-2 hover:border-yellow-600 hover:rounded-xl p-2"><Link to="/contact">CONTACT</Link></li> 
            </ul>
        </nav>
    </header>
    

    </>
    )

}
export default Header;