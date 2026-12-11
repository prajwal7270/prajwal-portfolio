import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { portfolio } from "../constant/portfolioData";
function Navbar() {

    const [menuOpen,setMenuOpen]=useState(false);

    return(

        <nav className="fixed top-0 left-0 w-full z-50">

            <div className="max-w-7xl mx-auto px-6 py-6">

                <div className="backdrop-blur-xl bg-white/10  rounded-full px-8 py-4 flex justify-between items-center">

                    <h2 className="text-black font-bold text-xl">
                        {portfolio.name}
                    </h2>

                    <ul className="hidden lg:flex gap-10 text-white">

                        {portfolio.navLinks.map((item)=>(
                            <li
                                key={item}
                                className="cursor-pointer hover:text-gray-300 duration-300"
                            >
                                {item}
                            </li>
                        ))}

                    </ul>

                    <button
                    onClick={()=>setMenuOpen(!menuOpen)}
                    className="lg:hidden text-white text-2xl"
                    >
                        {menuOpen ? <FaTimes/> : <FaBars/>}
                    </button>

                </div>

            </div>

        </nav>

    )

}

export default Navbar;