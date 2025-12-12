import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./Pages/Home/Home";
import Blog from "./Pages/BlogPage/BlogPage";
import Newsletter from "./Pages/Newsletter/Newsletter";
import App from "./App";
import { store } from "./Redux/Store/Store";
import { Provider } from "react-redux";
const routs = createBrowserRouter([
      {
            path: "/",
            element: <App></App>,
            children: [
                  {
                        path: "",
                        element: <Home></Home>,
                  },
                  {
                        path: "/blog/:id",
                        element: <Blog></Blog>,
                  },
                  {
                        path: "/newsletter",
                        element: <Newsletter></Newsletter>,
                  },
            ],
      },
]);
createRoot(document.getElementById("root")!).render(
      <StrictMode>
            <Provider store={store}>
                  <RouterProvider router={routs}></RouterProvider>
            </Provider>
      </StrictMode>
);
