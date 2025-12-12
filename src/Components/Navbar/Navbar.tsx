import { NavLink } from "react-router-dom";
import type { NavbarProps } from "../../interfaces/interfaces";
import { useState } from "react";
import ThemeToggle from "../ThemeToggle/ThemeToggle";

function Navbar({ logo, links, onThemeChange, currentTheme }: NavbarProps) {
      const [isOpen, setIsOpen] = useState(false);

      const renderLinks = (isMobile: boolean) => (

            <ul className={`flex ${isMobile ? "flex-col items-center gap-6" : "gap-3.5"} text-lg lg:text-xl`}>
                  {links.map((link) => (
                        <li key={link.path}>
                              <NavLink
                                    to={link.path}
                                    onClick={() => isMobile && setIsOpen(false)}
                                    className={({ isActive }) => isActive ? "font-bold" : ""}
                              >
                                    {link.link}
                              </NavLink>
                        </li>
                  ))}
                  
            </ul>
      );

      return (
            <nav className="relative w-full z-50  dark:bg-backgrond dark:text-white">
                  <div className="flex justify-between items-center py-6 px-5 md:py-7 lg:py-[30px] lg:px-28">

                        <div>
                              <h3 className="text-lg font-semibold lg:text-xl">{logo}</h3>
                        </div>

                        <div className="hidden md:flex items-center gap-6">
                              {renderLinks(false)}
                              <ThemeToggle currentTheme={currentTheme} onToggle={onThemeChange} />
                        </div>

                        <button
                              className="md:hidden p-2" onClick={() => setIsOpen(true)}
                              aria-label="Open menu">
                              <img src="/assets/icons/menu-outline.png" alt="menu-icon" />
                        </button>

                  </div>
                  <div
                        className={`fixed inset-0 z-50 bg-white dark:bg-backgrond dark:text-white transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "translate-x-full"
                              } md:hidden flex flex-col items-center justify-center gap-8`}>

                        <button
                              className="absolute bottom-5 right-[50%] transition-transform translate-x-1/2 text-2xl font-bold p-2"
                              onClick={() => setIsOpen(false)} >
                              X
                        </button>

                        {renderLinks(true)}

                        <ThemeToggle currentTheme={currentTheme} onToggle={onThemeChange} />
                  </div>
            </nav>
      );
}

export default Navbar;