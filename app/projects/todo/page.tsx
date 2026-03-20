"use client";

import { useState } from "react";



export default function Page () {
    const [task, setTask] = useState();

    // function handleNewTask {
        
    // }

  return (
    <div className="flex h-full w-4xl justify-center pt-3">
        <div className="">
            
        <p className="font-bold ">To-do list</p>
        <button className="bg-purple-500 p-5 btn-press rounded-md mt-3">Add new task +</button>
        </div>
    </div>
  )
}
