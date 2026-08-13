import React, { useEffect, useState } from "react";
import "./App.css";

const App = () => {
  const[showForm ,setShowForm]=useState(true)
    useEffect(()=>{
      setTimeout(()=>{
        setShowForm(true)
        },3000)
    })
      


    return (
      <div className='min-h-screen flex justify-center items-center'>
        {
          showForm && (
            <form action="" className="flex flex-col shadow-lg h-75 w-80 p-2">
            <div className="font-algerian text-end cursor-pointer p-4 hover:text-red-500" onClick={()=>setShowForm(false)}>x</div>
            <label htmlFor="">Name</label>
            <input type="text" placeholder="enter your name" className="border-2 rounded-2xl text-center" />
            <label htmlFor="">Email</label>
            <input type="text" placeholder="enter you email" className="border-2 rounded-2xl text-center" />
            <label htmlFor="">Password</label>
            <input type="text" placeholder="enter your password" className="border-2 rounded-2xl text-center" />
            <div className="text-center mt-5">
              <button className="border-2 shadow-lg w-40 cursor-pointer rounded-2xl">Submit</button>
            </div>
            </form>
          )
        }
      </div>
    )
  }

export default App;
