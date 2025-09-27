import { FaPlus } from "react-icons/fa6";

const Header = () => {
  return (
    <div className="px-2 py-1 md:px-16 md:py-5 flex justify-between items-center bg-white p-2 md:p-4 rounded shadow">
      <div>
        <h2 className="text-lg md:text-2xl font-meedium md:font-semibold">CS — Ticket System</h2>
      </div>
      <div className="flex gap-5 items-center text-lg text-[rgba(0,0,0,0.9)]">
        <div className="hidden md:flex gap-5">
        <p>Home</p>
        <p>FAQ</p>
        <p>Blog</p>
        <p>Download</p>
        <p>contect</p>
        </div>
        <button className="text-md md:text-lg flex justify-center gap-1 md:gap-2 items-center bg-gradient-to-r from-[rgba(99,46,227,1)] to-[rgba(159,98,242,1)] text-white px-2 md:px-4 py-1 md:py-2 rounded-xs md:rounded-md font-medium"><FaPlus />New Ticket</button>
      </div>
    </div>
  );
};

export default Header;
