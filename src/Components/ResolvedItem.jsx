import React from 'react'

const ResolvedItem = ({roslvedtask}) => {
  return (
    <div className='bg-[rgba(224,231,255,1)] p-4 my-3 shadow-xsm rounded-lg s'>
      <p>{roslvedtask.title}</p>
    </div>
  )
}

export default ResolvedItem
