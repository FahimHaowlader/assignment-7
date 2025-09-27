import vector1 from '../assets/vector1.png'
import vector2 from '../assets/vector2.png'
const Result = ({progress,resolved}) => {
  return (
    <div className='flex gap-5 p-16 justify-between relative'>
      <div className='bg-gradient-to-r from-[rgba(99,46,227,1)] to-[rgba(159,98,242,1)] flex gap-20 justify-between rounded-md relative'>
        <img src={vector1} alt="" className='h-60 w-72'/>
        <img src={vector1} alt=""  className='transform scale-x-[-1] h-60 w-72'/>
        <div className='absolute top-16 left-[270px] text-white flex flex-col gap-5'>
            <h1 className='text-2xl text-center'>In-Progress</h1>
            <h2 className='text-4xl font-bold text-center'>{progress}</h2>
        </div>
      </div>
     <div className='bg-gradient-to-r from-[rgba(84,207,104,1)] to-[rgba(0,130,122,1)] flex gap-20 justify-between rounded-md relative'>
        <img src={vector1} alt="" className='h-60 w-72'/>
        <img src={vector1} alt=""  className='transform scale-x-[-1] h-60 w-72'/>
        <div className='absolute top-16 left-[270px] text-white flex flex-col gap-5'>
            <h1 className='text-2xl text-center'>Resolved</h1>
            <h2 className='text-4xl font-bold text-center'>{resolved}</h2>
        </div>
      </div>
    </div>
  )
}

export default Result
