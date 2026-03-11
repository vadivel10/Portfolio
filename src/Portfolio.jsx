import portfolio1 from "./assets/portfolio1.png"
import portfolio2 from "./assets/portfolio2.png"
import portfolio3 from "./assets/portfolio3.png"



function Portfolio(){
    return(
        <>
        <div className="w-11/12 mx-auto border-b-2 p-4">
            <h1 className="text-5xl font-bold">Portfolio</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 p-5">
            <div className="p-2 rounded-2xl h-100 bg-black text-white">
                <figure className="flex flex-col items-center gap-7">
                    <img src={portfolio1} className="h-60" alt="" />
                    <h1 className="text-center text-4xl font-bold">Project One</h1>
                    <button className=" p-2 px-3 bg-green-500 text-white text-xl rounded-xl" onClick={()=>window.open("https://vadivel10.github.io/UNICLUB/","_blank")}>Live Preview</button>
                </figure>
             
            </div>
            <div className="border p-2 rounded-2xl h-100 bg-black text-white">
                <figure className="flex flex-col items-center gap-7">
                    <img src={portfolio3} className="h-60" alt="" />
                    <h1 className="text-center text-4xl font-bold">Project Two</h1>
                    <button className=" p-2 px-3 bg-green-500 text-white text-xl rounded-xl" onClick={()=>window.open("https://calculator-pied-delta.vercel.app/","_blank")} >Live Preview</button>
                </figure>
             
            </div>
            <div className="bg-black text-white p-2 rounded-2xl">
                <figure className="flex flex-col items-center gap-7">
                    <img src={portfolio2} className="h-60" alt="" />
                    <h1 className="text-center text-4xl font-bold">Project Three</h1>
                    <button className=" p-2 px-3 bg-green-500 text-white rounded-xl text-xl" onClick={()=>window.open("https://vadivel10.github.io/mimic-server-/","_blank")}>Live Preview</button>
                </figure>
             
            </div>


        </div>
        </>
    )
    
    
}
export default Portfolio