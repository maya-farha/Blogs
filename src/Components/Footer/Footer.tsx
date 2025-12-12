function Footer() {
      return (
            <div className="flex flex-col-reverse md:flex-row gap-3.5 p-8 pt-[30px] lg:p-28 items-center md:items-start">
                  <span className="texr-center">&copy; 2023</span>

                  <ul className=" md:flex  md:justify-center md:items-center  gap-3.5">
                        <li className="text-center">                
                              <a href="https://twitter.com">twitter</a>
                        </li>
                        <li className="text-center">                
                              <a href="">LinkedIn</a>
                        </li>
                        <li className="text-center">                
                              <a href="">Email</a>
                        </li>
                        <li className="text-center">                
                              <a href="">Rss feed</a>
                        </li>
                        <li className="text-center">
                              <a href=""> Add to Feedly</a>
                        </li>
                  </ul>
            </div>
            );
}

export default Footer;
