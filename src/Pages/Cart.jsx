import React, { useContext, useState } from "react";
import { GoHeartFill } from "react-icons/go";
import { GoHeart } from "react-icons/go";
import { LuTrash2 } from "react-icons/lu";
import { CartProvider } from "../Components/Context/CartContext";
import { Link } from "react-router";

const Cart = () => {
   let { cartList, setCartList } = useContext(CartProvider);

   let subTotal = cartList.reduce((prev, curr) => prev + curr.price, 0);

   let shipping = cartList.length > 0 ? 2.0 : 0;
   let total = subTotal + shipping;

   let [favList, setFavList] = useState(false);
   let handlefavbtn = () => {
      setFavList(!favList);
   };

   let handleBuyBtn = () => {
      alert("Thanks For Purchasing!");
   };

   let handleRemove = (index) => {
      let updatedList = [...cartList];
      updatedList.splice(index, 1);
      setCartList(updatedList);
   };

   return (
      <section>
         <div class="max-w-5xl max-lg:max-w-2xl mx-auto p-4">
            <h1 class="text-xl font-semibold text-slate-900">Shopping Cart</h1>
            <div class="grid lg:grid-cols-3 lg:gap-x-8 gap-x-6 gap-y-8 mt-6">
               <div class="lg:col-span-2 space-y-6">
                  {cartList.map((item, index) => (
                     <div class="flex items-center gap-4 bg-white px-4 py-6 rounded-md shadow-sm border border-gray-200">
                        <div class="flex gap-6 sm:gap-4 max-sm:flex-col">
                           <div class="w-24 h-24 max-sm:w-24 max-sm:h-24 shrink-0">
                              <img
                                 src={item.image}
                                 class="w-full h-full object-contain"
                              />
                           </div>
                           <div class="flex flex-col gap-4">
                              <div>
                                 <h3 class="text-sm sm:text-base font-semibold text-slate-900">
                                    {item.title}
                                 </h3>
                              </div>
                              <div class="mt-auto">
                                 <h3 class="text-sm font-semibold text-slate-900">
                                    ${item.price}
                                 </h3>
                              </div>
                           </div>
                        </div>

                        <div class="ml-auto flex flex-col">
                           <div class="flex items-center gap-4 justify-end">
                              <GoHeart
                                 onClick={handlefavbtn}
                                 className={`${
                                    favList
                                       ? "hidden"
                                       : "text-[25px] text-slate-500 hover:text-red-600"
                                 }`}
                              />
                              <GoHeartFill
                                 onClick={handlefavbtn}
                                 className={`${
                                    favList
                                       ? "text-[25px] text-red-600"
                                       : "hidden"
                                 }`}
                              />

                              <LuTrash2
                                 onClick={() => handleRemove(index)}
                                 className="text-[25px] text-slate-500 hover:text-red-600"
                              />
                           </div>
                        </div>
                     </div>
                  ))}
               </div>

               <div class="bg-white rounded-md px-4 py-6 h-max shadow-sm border border-gray-200">
                  <ul class="text-slate-500 font-medium space-y-4">
                     <li class="flex flex-wrap gap-4 text-sm">
                        Subtotal
                        <span class="ml-auto font-semibold text-slate-900">
                           ${subTotal}
                        </span>
                     </li>
                     <li class="flex flex-wrap gap-4 text-sm">
                        Shipping
                        <span class="ml-auto font-semibold text-slate-900">
                           {`${cartList.length > 0 ? "$2.00" : "$0"}`}
                        </span>
                     </li>
                     {/* <li class="flex flex-wrap gap-4 text-sm">
                     Tax
                     <span class="ml-auto font-semibold text-slate-900">
                        $4.00
                     </span>
                  </li> */}
                     <hr class="border-slate-300" />
                     <li class="flex flex-wrap gap-4 text-sm font-semibold text-slate-900">
                        Total <span class="ml-auto">${total}</span>
                     </li>
                  </ul>
                  <div class="mt-8 space-y-4">
                     <button
                        onClick={handleBuyBtn}
                        type="button"
                        class="text-sm px-4 py-2.5 w-full font-medium tracking-wide bg-slate-800 hover:bg-slate-900 text-white rounded-md cursor-pointer">
                        Buy Now
                     </button>
                     <button
                        type="button"
                        class="text-sm px-4 py-2.5 w-full font-medium tracking-wide bg-slate-50 hover:bg-slate-100 text-slate-900 border border-gray-300 rounded-md cursor-pointer">
                        <Link to="/shop">Continue Shopping</Link>
                     </button>
                  </div>
                  <div class="mt-5 flex flex-wrap justify-center gap-4">
                     <img
                        src="https://readymadeui.com/images/master.webp"
                        alt="card1"
                        class="w-10 object-contain"
                     />
                     <img
                        src="https://readymadeui.com/images/visa.webp"
                        alt="card2"
                        class="w-10 object-contain"
                     />
                     <img
                        src="https://readymadeui.com/images/american-express.webp"
                        alt="card3"
                        class="w-10 object-contain"
                     />
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
};

export default Cart;
