import { CiCalendar } from "react-icons/ci";


const Issue = () => {
  return (
    <div className="bg-white rounded-md p-4 shadow space-y-2">
      <div className="flex justify-between items-center">
      <h1 className="text-lg font-medium line-clamp-1 w-[68%] ">Login Issues - Can't Access Account  </h1>
      <p className="flex justify-between items-center gap-2 text-[rgba(11,94,6,1)] bg-[rgba(185,248,207,1)] px-3 py-1 rounded-full"><p className=" w-4 h-4 rounded-full bg-[rgba(2,165,59,1)]"></p>Open</p>  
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
  )
}

export default Issue
