import { CiCalendar } from "react-icons/ci";
import {  toast } from 'react-toastify';


const Issue = ({issue,setTasks,setProgress,tasks}) => {
  // console.log(issue);
  return (
    <div className="bg-white rounded-md p-1 md:p-4 shadow  space-y-1 md:space-y-2 hover:cursor-pointer hover:shadow-2xl" onClick={() => {
     
      if (!tasks.find(task => task.id === issue.id)) {
         toast.success('Tasks In-Progress', {
              position: "top-right",
              autoClose: 3000,
              hideProgressBar: false,
              closeOnClick: false,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
              theme: "light",
            });
      } else {

      }
     setProgress(value => {
       if (tasks.find(task => task.id === issue.id)) {
          return value;
        }
         return value +1;
      });
      setTasks(prevTasks => {
       if (!prevTasks.find(task => task.id === issue.id)) {
          return [...prevTasks, issue];
        }
        return prevTasks;
      });
      
      
    }}>
      <div className="flex justify-between items-center">
      <h1 className="text-lg font-medium line-clamp-1 w-[55%] md:w-[68%] ">{issue.title}</h1>
      {issue.status == "In Progress" ? <p className="flex justify-between items-center gap-1 md:gap-2 text-[rgba(156,119,0,1)] bg-[rgba(248,243,185,1)] px-2 md:px-3 py-1 rounded-full"><span className=" w-3 md:w-4 h-3 md:h-4 rounded-full bg-[rgba(254,187,12,1)]"></span>In- Progress</p> : <p className="flex justify-between items-center gap-1 md:gap-2 text-[rgba(11,94,6,1)] bg-[rgba(185,248,207,1)] px-2 md:px-3 py-1 rounded-full"><span className="w-3 md:w-4 h-3 md:h-4 rounded-full bg-[rgba(2,165,59,1)]"></span>Open</p>  }
      </div>
      <div>
        <p className="line-clamp-2 text-[16px] text-gray-500">Lorem Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia, alias asperiores. ipsum dolor sit, amet consectetur adipisicing elit. Accusantium, quod.</p>
      </div>
      <div className="flex justify-between items-center ">
        <div className="flex justify-between items-center gap-3">
        <p className="hidden md:static text-gray-500 ">{issue.id}</p>
        {issue.priority == "Low" ? <p className="text-green-500">LOW PRIORITY</p> : issue.priority == "Medium" ? <p className="text-amber-500">MEDIUM PRIORITY</p> : <p className="text-red-500">HIGH PRIORITY</p>}
        
        </div>
        <div className="flex justify-between items-center gap-4 text-gray-500">
            <p className="hidden md:static">{issue.customer}</p>
            <p className="flex justify-between items-center gap-1"><CiCalendar className="w-6 h-6 text-black"/> {issue.createdAt} </p>
        </div>
      </div>
    </div>
  )
}

export default Issue
