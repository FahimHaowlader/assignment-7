import Issue from "./Issue"
import { CiCalendar } from "react-icons/ci";
import TaskItem from "./TaskItem"
import ResolvedItem from "./ResolvedItem";

import { useState,useEffect } from "react";



const Customers = ({setProgress,setResolved}) => {
    const [issues, setIssues] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [resolvedItems, setResolvedItems] = useState([]);
    useEffect(() => {
        fetch('data.json')
            .then(response => response.json())
            .then(data => setIssues(data))
            .catch(error => console.error('Error fetching issues:', error));
    },[]);
  return (
    <div className="md:flex justify-between px-4 md:px-16 py-3 md:py-5 gap-10 pb-6 md:pb-16">
      <div className=" md:w-[1050px] ">
        <h1 className="text-xl md:text-3xl font-semibold py-2">Customer Tickets</h1>
        <div className="grid md:grid-cols-2 gap-6">
            {issues.map(issue => <Issue key={issue.id} issue={issue} setTasks={setTasks} setProgress={setProgress}  tasks={tasks} />)}
            {/* <Issue/>
            <Issue/>
            <Issue/> */}
             {/* <div className="bg-white rounded-md p-4 shadow space-y-2">
                  <div className="flex justify-between items-center">
                  <h1 className="text-lg font-medium line-clamp-1 w-[68%]">Login Issues - Can't Access Account erfergrgfyhfttft </h1>
                  <p className="flex justify-between items-center gap-2 text-[rgba(156,119,0,1)] bg-[rgba(248,243,185,1)] px-3 py-1 rounded-full"><p className=" w-4 h-4 rounded-full bg-[rgba(254,187,12,1)]"></p>In- Progress</p>  
                  </div>
                  <div>
                    <p className="line-clamp-2 text-[16px] text-gray-500">Lorem Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia, alias asperiores. ipsum dolor sit, amet consectetur adipisicing elit. Accusantium, quod.</p>
                  </div>
                  <div className="flex justify-between items-center ">
                    <div className="flex justify-between items-center gap-3">
                    <p className="text-gray-500 ">#1001</p>
                    <p className="text-red-500">HIGH PRIORITY</p>
                    </div>
                    <div className="flex justify-between items-center gap-4 text-gray-500">
                        <p>John Smith</p>
                        <p className="flex justify-between items-center gap-1"><CiCalendar className="w-6 h-6 text-black"/> 31/31/2025 </p>
                    </div>
                  </div>
                </div>
             <div className="bg-white rounded-md p-4 shadow space-y-2">
                  <div className="flex justify-between items-center">
                  <h1 className="text-lg font-medium line-clamp-1 w-[68%]">Login Issues - Can't Access Account erfergrgfyhfttft </h1>
                  <p className="flex justify-between items-center gap-2 text-[rgba(156,119,0,1)] bg-[rgba(248,243,185,1)] px-3 py-1 rounded-full"><p className=" w-4 h-4 rounded-full bg-[rgba(254,187,12,1)]"></p>In- Progress</p>  
                  </div>
                  <div>
                    <p className="line-clamp-2 text-[16px] text-gray-500">Lorem Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia, alias asperiores. ipsum dolor sit, amet consectetur adipisicing elit. Accusantium, quod.</p>
                  </div>
                  <div className="flex justify-between items-center ">
                    <div className="flex justify-between items-center gap-3">
                    <p className="text-gray-500 ">#1001</p>
                    <p className="text-green-500">LOW PRIORITY</p>
                    </div>
                    <div className="flex justify-between items-center gap-4 text-gray-500">
                        <p>John Smith</p>
                        <p className="flex justify-between items-center gap-1"><CiCalendar className="w-6 h-6 text-black"/> 31/31/2025 </p>
                    </div>
                  </div>
                </div>
             <div className="bg-white rounded-md p-4 shadow space-y-2">
                  <div className="flex justify-between items-center">
                  <h1 className="text-lg font-medium line-clamp-1 w-[68%] ">Login Issues - Can't Access Account erfergrgfyhfttft </h1>
                  <p className="flex justify-between items-center gap-2 text-[rgba(156,119,0,1)] bg-[rgba(248,243,185,1)] px-3 py-1 rounded-full"><p className=" w-4 h-4 rounded-full bg-[rgba(254,187,12,1)]"></p>In- Progress</p>  
                  </div> 
                  <div>
                    <p className="line-clamp-2 text-[16px] text-gray-500">Lorem Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia, alias asperiores. ipsum dolor sit, amet consectetur adipisicing elit. Accusantium, quod.</p>
                  </div> 
                  <div className="flex justify-between items-center ">
                    <div className="flex justify-between items-center gap-3">
                    <p className="text-gray-500 ">#1001</p>
                    <p className="text-amber-500">MEDIUM PRIORITY</p>
                    </div>
                    <div className="flex justify-between items-center gap-4 text-gray-500">
                        <p>John Smith</p>
                        <p className="flex justify-between items-center gap-1"><CiCalendar className="w-6 h-6 text-black"/> 31/31/2025 </p>
                    </div>
                  </div>
                </div> */}
        </div>
      </div>
      <div className="w-72 md:w-80 ">
        <div>
            <h1 className="text-2xl text-gray-600 font-semibold pt-2">Task Status</h1>
            <div className="pb-4">
                {/* <TaskItem></TaskItem>
                <TaskItem></TaskItem> */}
                {tasks?.length > 0 ? tasks?.map((task, index) => <TaskItem key={index} task={task} setTasks={setTasks} setResolvedItems={setResolvedItems} setResolved={setResolved} setIssues={setIssues}  setProgress={setProgress}/>) :
                <p className="py-3 text-gray-500">Select a ticket to add to Task Status</p>}

            </div>
        </div>
        <div>
            <h1 className="text-2xl text-gray-600 font-semibold">Resolved Status</h1>
            <div>
                {/* <ResolvedItem></ResolvedItem>
                <ResolvedItem></ResolvedItem> */}
                  {resolvedItems?.length > 0 ? resolvedItems.map((roslvedtask, index) => <ResolvedItem key={index} roslvedtask={roslvedtask}  />) :
                <p className="py-3 text-gray-500">No resolved tasks yet.</p>}
             {/* <p className="py-3 text-gray-500">No resolved tasks yet.</p> */}
            </div>
        </div>

      </div>
    </div>
  )
}

export default Customers
