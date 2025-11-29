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

  async function fetchListOfProducts() {
    // setLoading(true);
    const apiResponse = await fetch("https://dummyjson.com/products");
    const result = await apiResponse.json();
    console.log(result)
    
    if(result && result?.products){
        setListOfProducts(result?.products);
    }
  }

  useEffect(() => {
    fetchListOfProducts();
  }, []);

  console.log(listOfProducts)

  return (
    <ShopingCartContext.Provider
      value={{
      
        listOfProducts,
        loading,
        setLoading,
        ProductDetails,
        setProductDetails,
      }}
    >
      {children}
    </ShopingCartContext.Provider>
  );
}

export default ShopingCartProvider;
