import { FaPlus } from "react-icons/fa6";

const Header = () => {
  return (
    <div className="px-16 py-5 flex justify-between items-center bg-white p-4 rounded shadow">
      <div>
        <h2 className="text-2xl font-semibold">CS — Ticket System</h2>
      </div>
      <div className="flex gap-5 items-center text-lg text-[rgba(0,0,0,0.9)]">
        <p>Home</p>
        <p>FAQ</p>
        <p>Blog</p>
        <p>Download</p>
        <p>contect</p>
        <button className="flex justify-center gap-2 items-center bg-gradient-to-r from-[rgba(99,46,227,1)] to-[rgba(159,98,242,1)] text-white px-4 py-2 rounded-md font-medium"><FaPlus />New Ticket</button>
      </div>
    </div>
  );
};

export default Header;
