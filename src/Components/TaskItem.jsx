import {  toast } from 'react-toastify';

const TaskItem = ({task,setTasks,setResolvedItems,setResolved,setProgress,setIssues}) => {
  return (
    <div className='p-1 md:p-3 my-1 md:my-3 bg-white shadow-xsm rounded-lg space-y-2'> 
      <h1 className='text-lg font-medium'>{task.title}</h1>
      <button className='text-center bg-[rgba(2,165,59,1)] w-full text-[16px] text-white py-3 rounded-md hover:cursor-pointer'
       onClick={()=>{
        toast.success('Tasks Resolved successfully', {
              position: "top-right",
              autoClose: 3000,
              hideProgressBar: false,
              closeOnClick: false,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
              theme: "light",
            });
        setTasks(prevTasks => prevTasks.filter(t => t.id !== task.id));
        setResolvedItems(prev => [...prev, task]);
        setResolved(value => value + 1);
        setProgress(value => value - 1 >= 0 ? value - 1 : 0);
        setIssues(prevIssues => prevIssues.filter(issue => issue.id !== task.id));
      }}>Complete</button>
    </div>
  )
}

export default TaskItem
