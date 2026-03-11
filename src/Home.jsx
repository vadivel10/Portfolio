import profile from "./assets/profile.png"
import { Link } from "react-router-dom";
function Home(){
    return(
        <>
        <div className="flex flex-col gap-5 md:flex-row justify-center items-center py-10">
            
            <div className="p-4 flex items-center justify-center ">
                <figure className="">
                    <img src={profile} alt="" className="h-110 w-110 rounded-full" />
                </figure>

            </div>
            <div className="flex flex-col md:flex-col justify-center gap-4 ">
                <h1 className="text-3xl font-bold text-orange-700">HI ! <i class="fa-regular fa-hand-peace text-5xl text-yellow-600"></i></h1>
                <h1 className="text-5xl md:text-7xl font-bold">I'm Vadivel</h1>
                <h2 className="text-4xl md:text-5xl">Mern Stack Developer</h2>
                <div className="flex flex-col md:flex-row gap-5">
                    <button className="border w-50 p-2 rounded rounded-5 bg-gray-800 text-white"><Link to="/portfolio">Portfolio</Link></button>
                <button className="border w-50 p-2 rounded rounded-5 bg-gray-800 text-white"><Link to="/contact">Contact</Link></button>
                </div>

            </div>
        
            

        </div>
        </>
    )
    
    
}
export default Home;