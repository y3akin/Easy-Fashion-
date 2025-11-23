import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import RootLayouts from "./Layout.jsx/RootLayouts.jsx";
import Shop from "./Pages/Shop.jsx";
import About from './Pages/About';
import Cart from "./Pages/Cart.jsx";
import CartContext from "./Components/Context/CartContext.jsx";

const router = createBrowserRouter([
   {
      path: "/",
      Component: RootLayouts,
      children: [
         { index: true, Component: App },
         { path: '/shop', Component: Shop },
         { path: '/about', Component: About },
         { path: '/cart', Component: Cart },
      ],
   },
]);

createRoot(document.getElementById("root")).render(
   <CartContext>
      <RouterProvider router={router} />
   </CartContext>
);
