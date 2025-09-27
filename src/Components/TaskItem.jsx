import React from 'react'

const TaskItem = () => {
  return (
    <div className='p-3 my-3 bg-white shadow-xsm rounded-lg space-y-2'> 
      <h1 className='text-lg font-medium'>Payment Failed - Card Declined</h1>
      <button className='text-center bg-[rgba(2,165,59,1)] w-full text-[16px] text-white py-3 rounded-md'>Complete</button>
    </div>
  )
}

export default TaskItem
