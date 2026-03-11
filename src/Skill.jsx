import html from "./assets/html.png"
import css from "./assets/css.png"
import js from "./assets/js.png"
import bootstrap from "./assets/bootstrap.png"
import tailwind from "./assets/tailwind.png"
import react from "./assets/react.png"
import node from "./assets/node.png"
import express from "./assets/express.png"
import mongo from "./assets/mongo.png"
import github from "./assets/github.png"


function Skill(){
    return(
        <>
     <div className="w-11/12 mx-auto border-b-2 p-5 ">
           <h6 className="">Explore My</h6>
        <h1 className="text-6xl font-bold">Skills</h1>
     </div>
        <div className=" grid grid-cols-1 md:grid-cols-2 mt-10 gap-5 p-10">
            
            <div className="  flex flex-col gap-5 p-5 rounded-3xl bg-red-700">
                <h1 className="text-center text-4xl font-bold text-white">Frontend Development</h1>
                <figure className="grid grid-cols-3 gap-5 mt-5">
                    <img src={html} alt="" className=" rounded-3xl" />
                    <img src={css} alt="" className=" rounded-3xl" />
                    <img src={js} alt="" className=" rounded-3xl" />
                    <img src={bootstrap} alt="" className=" rounded-3xl" />
                    <img src={tailwind} alt="" className=" rounded-3xl" />
                    <img src={react} alt="" className=" rounded-3xl" />
                    <img src={github} alt="" className="rounded-3xl" />
                </figure>
            </div>
            <div className=" flex flex-col p-5 rounded-3xl bg-yellow-500">
                  <h1 className="text-center text-4xl font-bold text-white">Backend Development</h1>
                <figure className="grid grid-cols-2 justify-center items-center gap-5 p-5 mt-5">
                    <img src={node} alt=""  className=" rounded-3xl"/>
                    <img src={express} alt=""  className=" rounded-3xl"/>
                </figure>
                <figure className="flex items-center justify-center">
                    <img src={mongo} alt="" className=" rounded-3xl" />

                </figure>
            </div>
            
        </div>
        </>
    )
    
    
}
export default Skill