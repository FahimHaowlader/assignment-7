import vector1 from '../assets/vector1.png'
import vector2 from '../assets/vector2.png'
const Result = ({progress,resolved}) => {
  return (
    <div className=' md:flex gap-5 p-4 md:p-16 justify-between relative'>
      <div className='bg-gradient-to-r from-[rgba(99,46,227,1)] to-[rgba(159,98,242,1)] flex gap-20 justify-between rounded-md relative'>
        <img src={vector1} alt="" className='h-24 md:h-60 w-24 md:w-72'/>
        <img src={vector1} alt=""  className='transform scale-x-[-1] h-24 md:h-60 w-24 md:w-72'/>
        <div className='absolute top-4 md:top-16 left-24 md:left-[270px] text-white flex flex-col  gap-1 md:gap-5'>
            <h1 className='text-lg md:text-2xl text-center'>In-Progress</h1>
            <h2 className='text-xl md:text-4xl font-bold text-center'>{progress}</h2>
        </div>
      </div>
     <div className='mt-4 md:mt-0 bg-gradient-to-r from-[rgba(84,207,104,1)] to-[rgba(0,130,122,1)] flex gap-20 justify-between rounded-md relative'>
        <img src={vector1} alt="" className='h-24 md:h-60 w-24 md:w-72'/>
        <img src={vector1} alt=""  className='transform scale-x-[-1] h-24 md:h-60 w-24 md:w-72'/>
        <div className='absolute top-4 md:top-16 left-24 md:left-[270px] text-white flex flex-col  gap-1 md:gap-5'>
             <h1 className='text-lg md:text-2xl text-center'>Resolved</h1>
            <h2 className='text-xl md:text-4xl font-bold text-center'>{resolved}</h2>
        </div>
      </div>
    </div>
  )
}

export default Result
