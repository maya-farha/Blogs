import { Outlet } from "react-router-dom";
import Navbar from "./Components/Navbar/Navbar";
import type { link } from "./interfaces/interfaces"; // تأكد أن الاسم Link بحرف كبير إن أمكن كعرف سائد
import { useState } from "react";
import Footer from "./Components/Footer/Footer";

function App() {

      const links: link[] = [
            { link: "Blog", path: "/blog/4" },
            { link: "Projects", path: "/blog/6" },
            { link: "About", path: "/" },
            { link: "Newsletter", path: "/newsletter" },
      ];

      const [theme, setTheme] = useState("light");

      const handleThemeChange = (newThemeValue: string) => {
            setTheme(newThemeValue);
      };

      return (
            <div
                  className={`${theme === "light" ? "light" : "dark"
                        } m-0 p-0 font-family-sans bg-white dark:bg-backgrond dark:text-white min-h-screen`} >

                  <Navbar
                        logo="Your Name"
                        links={links}
                        onThemeChange={handleThemeChange}
                        currentTheme={theme}
                  />

                  <Outlet />
                  <Footer />
            </div>
      );
}

export default App;