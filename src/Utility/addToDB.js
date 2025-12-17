import { toast } from "react-toastify";

const getStoredBook=()=>{
    const storeBookedStr=localStorage.getItem("readList");
    if (storeBookedStr){
        const storeBookData=JSON.parse(storeBookedStr);
        return storeBookData;
    }

    else
        return [];
}


const addToStoreDB=(id)=>{
    const storeBookData=getStoredBook();

    if(storeBookData.includes(id)){
       // alert("Already Read!")
        toast("Already Read!");
    }   

    else{
        storeBookData.push(id);
        const data=JSON.stringify(storeBookData);
        localStorage.setItem("readList", data);
    }
        
}

export {addToStoreDB,getStoredBook};