import React from 'react'

const TaskItem = ({task,setTasks,setResolvedItems}) => {
  return (
    <div className='p-3 my-3 bg-white shadow-xsm rounded-lg space-y-2'> 
      <h1 className='text-lg font-medium'>{task.title}</h1>
      <button className='text-center bg-[rgba(2,165,59,1)] w-full text-[16px] text-white py-3 rounded-md hover:cursor-pointer'
       onClick={()=>{
        setTasks(prevTasks => prevTasks.filter(t => t.id !== task.id));
        setResolvedItems(prev => [...prev, task]);
      }}>Complete</button>
    </div>
  )
}

export default TaskItem
