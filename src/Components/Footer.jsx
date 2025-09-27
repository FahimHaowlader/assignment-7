import { FaFacebookSquare } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";


const Footer = () => {
  return (
    <>
   
    <div className="bg-black p-4 md:p-16 md:flex justify-between text-gray-400 space-y-5 md:space-y-0">
      <div className="w-72 md:w-96">
        <h2 className="text-2xl text-white font-semibold pb-5">CS — Ticket System</h2>
        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
      </div>
      <div className="w-40 space-y-5">
        <h2 className="text-xl font-medium text-white">Company</h2>
        <p>About Us</p>
        <p>Our Mission</p>
        <p>Contact Saled</p>
      </div>
      <div className="w-40 space-y-5">
        <h2 className="text-xl font-medium text-white">Services</h2>
        <p>Products & Services</p>
        <p>Customer Stories</p>
        <p>Download Apps</p>
      </div>
       <div className="w-40 space-y-5">
        <h2 className="text-xl font-medium text-white">Information</h2>
        <p>Privacy Policy</p>
        <p>Terms & Conditions</p>
        <p>Join Us</p>
      </div>
      <div className="w-52 space-y-5">
        <h2 className="text-xl font-medium text-white">Social Links</h2>
        <p className="flex justify-center items-center gap-3"><FaFacebookSquare/>@CS — Ticket System</p>
         <p className="flex justify-center items-center gap-3"><FaXTwitter/>@CS — Ticket System</p>
        <p className="flex justify-center items-center gap-3"><FaLinkedin/>@CS — Ticket System</p>
      </div>
    </div>
    <p className="bg-black text-white text-center py-5"> © 2025 CS — Ticket System. All rights reserved.</p>
     </>
  )
}

export default Footer
