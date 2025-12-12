import type { ThemeToggleProps } from "../../interfaces/interfaces";

function ThemeToggle({ currentTheme, onToggle }: ThemeToggleProps) {
      const isDark = currentTheme === "moon";

      return (
            <div
                  className="relative w-20 h-10 dark:bg-white  bg-backgrond rounded-full flex items-center cursor-pointer px-2  border border-gray-200"
                  onClick={() => onToggle(isDark ? "light" : "moon")}> 
                  
                  <div className="absolute inset-0 flex justify-between items-center px-4 py-2">
                        <img
                              src="/assets/icons/moon.png"
                              alt="Moon"
                              className="w-5 h-5"
                        /> 
                        
                        <img
                              src="/assets/icons/sun.png"
                              alt="Sun"
                              className="w-5 h-5"
                        />
                        
                  </div>

                  <div
                        className={`z-10 w-6 h-6 bg-white dark:bg-backgrond rounded-full transform transition-transform duration-300 ease-in-out
                  ${isDark ? "translate-x-10" : "translate-x-0"}`}
                  ></div>
            </div>
      );
}

export default ThemeToggle
