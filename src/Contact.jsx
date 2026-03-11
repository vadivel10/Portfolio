function Contact(){
    const sendMail=()=>{
        window.location.href ="mailto:vadihandball@gmail.com";
    };
    return(
        <>
        <div className="flex flex-col gap-10 ">
            <div className="text-center w-11/12 mx-auto border-b-2 p-5 ">
            <h6 className="font-bold">Get In Touch</h6>
            <h1 className="text-5xl font-bold">Contact Me</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 p-5">
            <div className="flex flex-col  gap-5 p-10 ">
                <div className="flex gap-5">
                    <h3><i class="fa-solid fa-phone text-3xl text-blue-600"></i></h3>
                    <h1 className="text-2xl">+91 6374506764</h1>
                </div>
                <div className="flex gap-5">
                    <h3><i class="fa-solid fa-envelope text-3xl text-blue-600"></i></h3>
                    <h1 className="text-xl md:text-2xl">Vadihandball@gmail.com</h1>
                </div>
                <div className="flex gap-5">
                    <h3><i class="fa-solid fa-location-dot text-3xl text-blue-600"></i></h3>
                    <h1 className="text-2xl">37/39,Udaiyanpatti,<br />
                        Olaiyur road,Trichy,<br />
                        Tamilnadu-620021

                    </h1>
                </div>
                <div className="flex gap-5">
                    <h3><i class="fa-solid fa-link text-3xl text-blue-600"></i></h3>
                    <h1 className="text-xl md:text-2xl">linkedin.com/in/vadivel-m-m-a60a82280</h1>
                    

                </div>
                <div className="flex gap-5">
                    <h3><i class="fa-solid fa-link text-3xl text-blue-600"></i></h3>
                    <h1 className="text-xl md:text-2xl">https://github.com/vadivel10</h1>
                    

                </div>

            </div>
            <div className="flex flex-col items-center justify-center gap-7 w-full p-5 bg-black/70  rounded-xl">
            <input type="text" placeholder="Name" className="w-full p-2 rounded-xl text-gray-500 bg-white" />
            <input type="mail" placeholder="Email" className="bg-white w-full p-2 text-gray-500 rounded-xl" />
            <input type="text" placeholder="Message"  className="rounded-xl w-full p-2 h-50 text-gray-500 bg-white"/>
            <button className="px-10 py-2 bg-red-600 text-white rounded-xl" onClick={sendMail}>Submit</button>
        </div>
        </div>
        <div className="border h-50 bg-gray-700 text-center flex flex-col gap-5 p-10 text-white w-full">
            <h1 className="text-3xl">VADIVEL</h1>
            <h1 className="flex gap-5 text-2xl items-center justify-center cursor-pointer"><i class="fa-brands fa-github" onClick={()=>window.open("https://github.com/vadivel10","_blank")}></i>
            <i class="fa-brands fa-linkedin-in" onClick={()=>window.open("linkedin.com/in/vadivel-m-m-a60a82280","_blank")}></i>
            <i class="fa-brands fa-twitter" ></i></h1>
            <h1>Vadivelcode.All rights reserved</h1>

        </div>
        </div>


        </>
    )
    
    
}
export default Contact