import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import Loading from "../Components/UI/Loading";
import { CartProvider } from "../Components/Context/CartContext";
import { GoHeart } from "react-icons/go";
import { GoHeartFill } from "react-icons/go";

const Shop = () => {
   let [favList, setFavList] = useState(false);
   let handlefavbtn = (item) => {
      setFavList(!favList);
   };

   let { cartList, setCartList } = useContext(CartProvider);

   let [loading, setLoading] = useState(false);

   let [product, setProduct] = useState([]);

   useEffect(() => {
      setLoading(true);
      axios
         .get("https://fakestoreapi.com/products")
         .then((ress) => {
            setProduct(ress.data);
            setLoading(false);
         })
         .catch((err) => {
            console.log(err);
         });
   }, []);

   let handleAddToCart = (pdt) => {
      setCartList([...cartList, pdt]);
   };

   if (loading) {
      return <Loading />;
   }

   return (
      <section>
         <div class="p-4 mx-auto mb-5">
            <div class="border-b border-gray-300 pb-4">
               <h2 class="text-slate-900 text-2xl font-bold">Hot list</h2>
               <p class="text-slate-600 mt-2">
                  Out the most popular and trending products.
               </p>
            </div>

            <div class="grid grid-cols-5 gap-4 mt-8">
               {product.map((item) => (
                  <div class="flex flex-col border border-gray-300 shadow-sm rounded-md p-1.5 transition-all relative overflow-hidden">
                     <div class="w-full bg-slate-50 rounded-md overflow-hidden">
                        <img
                           src={item.image}
                           alt="Product-1"
                           class="w-full aspect-square"
                        />
                     </div>
                     <div class="py-4 px-2 text-left">
                        <h6 class="text-[16px] font-semibold text-slate-900  line-clamp-2">
                           {item.title}
                        </h6>
                        <h6 class="text-[12px] font-medium text-[#4e4d4d] line-clamp-2">
                           {item.description}
                        </h6>
                        <div class="mt-2">
                           <p class="text-slate-900 font-medium text-sm break-all">
                              <span class="mr-1.5">MRP:</span>

                              {item.price}
                           </p>
                        </div>
                     </div>

                     <div class="mt-3 h-10">
                        <div class="flex items-center absolute bottom-0 left-0 right-0 w-full h-10">
                           <button
                              onClick={()=>handlefavbtn(item)}
                              type="button"
                              title="Save"
                              class="flex items-center justify-center cursor-pointer border-t border-gray-200 outline-0 h-full w-1/4 hover:bg-gray-100">
                              <GoHeart
                                 className={`${
                                    favList
                                       ? "hidden"
                                       : "text-[25px] text-slate-500 hover:text-red-600"
                                 }`}
                              />
                              <GoHeartFill
                                 className={`${
                                    favList
                                       ? "text-[25px] text-red-600"
                                       : "hidden"
                                 }`}
                              />
                           </button>

                           <button
                              onClick={() => handleAddToCart(item)}
                              type="button"
                              class="flex items-center justify-center bg-[#fc2779] hover:bg-[#ff0968] cursor-pointer text-sm text-white font-semibold border-0 outline-0 h-full w-9/12">
                              Add to Bag
                           </button>
                        </div>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>
   );
};

export default Shop;
