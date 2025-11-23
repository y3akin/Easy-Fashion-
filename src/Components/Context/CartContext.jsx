import React, {createContext, useState} from 'react'



let CartProvider = createContext()
const CartContext = ({children}) => {

  let [cartList, setCartList] = useState([])
let payLoad = {cartList, setCartList}

  return (
    <CartProvider.Provider value={payLoad}>
      {children}
    </CartProvider.Provider>
  )
}

export {CartProvider}
export default CartContext
