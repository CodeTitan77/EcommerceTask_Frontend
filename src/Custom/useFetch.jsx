import {useState,useEffect} from "react";
const useFetch=(url)=>{
    const [loading,setLoading]=useState(false);
    const [error,setError]=useState("");
    const [data,setData]=useState("");
    useEffect(()=>{
        const fecthData=async ()=>{
            setLoading(true);
         try{
        const res=await fetch(url);
        const data=await res.json();
        setData(data);
         }
         catch(error){
            setError(error.message);
         }
         finally{
            setLoading(false);
         }
        }
        fecthData();

    },[url])
    return {loading,error,data}
}
export default useFetch;