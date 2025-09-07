import { createContext, useState, useEffect, useContext } from "react";

export const ProductContext = createContext();


export function ProductProvider({children}){
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(()=>{
    const fetchdata = async ()=>{
      try{

        const res = await fetch('/api/products');
        if(!res.ok) throw new Error("something went wrong");
        const data = await res.json();
        console.log(data);
        setProducts(data);
      }catch(err){
        setError(err.message);
        console.log(err);
      }finally{
        setLoading(false);
      }

    }
    fetchdata();
  },[])

  return(
    <ProductContext.Provider value = {{products, loading, error}}>
        {children}
    </ProductContext.Provider>
  );

}


export function useProducts(){
    return useContext(ProductContext)
}