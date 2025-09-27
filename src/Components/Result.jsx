import vector1 from '../assets/vector1.png'
import vector2 from '../assets/vector2.png'
const Result = () => {
  return (
    <div className='flex gap-5 p-16 justify-between'>
      <div className='bg-gradient-to-r from-[rgba(99,46,227,1)] to-[rgba(159,98,242,1)] flex gap-20 justify-between rounded-md'>
        <img src={vector1} alt="" className='h-60 w-72'/>
        <img src={vector1} alt=""  className='transform scale-x-[-1] h-60 w-72'/>
      </div>
     <div className='bg-gradient-to-r from-[#33cf8e] to-[rgba(2,165,59,1)] flex gap-20 justify-between rounded-md'>
        <img src={vector1} alt="" className='h-60 w-72'/>
        <img src={vector1} alt=""  className='transform scale-x-[-1] h-60 w-72'/>
      </div>
    </div>
  )
}

export default Result
