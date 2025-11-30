import React, { createContext, useEffect, useState } from 'react'

// create the context
// provide the state to context
// wrap context in root component
// consume the context using useContext


// 1. Create context
export const ShopingCartContext = createContext(null);

// 2. Provider Component
function ShopingCartProvider({ children }) {
  const [loading, setLoading] = useState(false);
  const [listOfProducts, setListOfProducts] = useState([]);
  const [ProductDetails,setProductDetails] = useState(null);
  const [cartItems,setCartItems] = useState([]);

  async function fetchListOfProducts() {
    // setLoading(true);
    const apiResponse = await fetch("https://dummyjson.com/products");
    const result = await apiResponse.json();
    console.log(result)
    
    if(result && result?.products){
        setListOfProducts(result?.products);
        setLoading(false)
    }
  }
  

function handleAddToCart(getProductDetails) {
  console.log(getProductDetails);

  let cpyExistingCartItems = [...cartItems];

  const findIndexOfCurrentItem = cpyExistingCartItems.findIndex(
    item => item.id === getProductDetails.id
  );

  if (findIndexOfCurrentItem === -1) {
    // Item not found → add to cart
    cpyExistingCartItems.push({
      ...getProductDetails,
      quantity: 1,
      totalPrice: getProductDetails.price,
    });
  } else {
    // Item exists → update quantity
    cpyExistingCartItems[findIndexOfCurrentItem].quantity += 1;
    cpyExistingCartItems[findIndexOfCurrentItem].totalPrice =
      cpyExistingCartItems[findIndexOfCurrentItem].quantity *
      getProductDetails.price;
  }

  setCartItems(cpyExistingCartItems);

  localStorage.setItem("cartItems", JSON.stringify(cpyExistingCartItems));
}



  useEffect(() => {
    fetchListOfProducts();
  }, []);

  console.log(cartItems)

  return (
    <ShopingCartContext.Provider
      value={{
      
        listOfProducts,
        loading,
        setLoading,
        ProductDetails,
        setProductDetails,
        handleAddToCart,
        cartItems,
       
      }}
    >
      {children}
    </ShopingCartContext.Provider>
  );
}

export default ShopingCartProvider;
