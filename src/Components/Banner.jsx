import React from "react";
import { Link } from "react-router";

const Banner = () => {
   return (
    
         <div className="mx-auto">
            <div className=" bg-gradient-to-r from-purple-100 via-pink-100 to-purple-50 px-6 py-40">
               <div className="max-w-3xl mx-auto text-center">
                  <h2 className="text-5xl font-semibold text-slate-900 mb-4">
                     Discover Amazing Products
                  </h2>
                  <p className="text-lg text-slate-600">
                     Streamlining your style journey with effortless click-to-closet velocity
                  </p>
                  <button className="bg-purple-600 text-white px-6 py-3 rounded-full text-base font-medium hover:bg-purple-700 cursor-pointer transition mt-8">
                     <Link to="/shop">Shop Now</Link>
                  </button>
               </div>
            </div>
         </div>
      
   );
};

export default Banner;
