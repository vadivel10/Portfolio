import aboutimg from "./assets/aboutimg.png"
function About(){
    return(
        <>
        <div className="flex flex-col  mt-2 p-5 w-11/12 mx-auto border-b-2">
            {/* <h6 className="font-bold ">Get To Know More</h6> */}
            <h1 className=" text-5xl md:text-7xl font-bold">About Me</h1>
        </div>
        <div className="flex flex-col p-5 gap-3 md:flex-row md:flex-grow ">
            <div className="">
                <figure className="p-5">
                    <img src={aboutimg} alt="" className="h-110 w-500 rounded-3xl" />
                </figure>

            </div>
            <div className="p-5 flex flex-col gap-5 ">
                <div className="text-center  p-5 rounded-3xl bg-amber-400">
                    <h1><i class="fa-solid fa-graduation-cap text-3xl"></i></h1>
                    <h1 className="text-3xl">Education</h1>
                    <p className="text-2xl">B.Sc Information Technology</p>
                    <p className="text-2xl">M.Sc Computer Science</p>

                </div>
                <p className="text-2xl p-5 bg-amber-700 rounded-3xl text-white">I am a passionate MERN Stack Developer with knowledge in MongoDB, Express.js, React.js, and Node.js. I enjoy building responsive and user-friendly web applications. I have experience developing full-stack projects and implementing modern UI designs with efficient backend functionality.I am always eager to learn new technologies and improve my problem-solving skills to create better digital solutions. </p>
                
                

            </div>

        </div>
        </>
    )
    
    
}
export default About