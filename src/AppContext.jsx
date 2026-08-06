import React, { use } from 'react'
import { useContext, createContext , useState} from 'react'
 const AppContext = createContext();

export function AppProvider({children}) {
   const [theme,setTheme] = useState("black");
   
   const [txtcolor,setTxtcolor] = useState("white")
   const[user,setUser] = useState({
    name:"Kira",
    role:"admin"
   })

   const [count,setCount] = useState(0);
   const login =()=>{
    alert("User Logged In ")
   }
  return (

<div className='abc' style={{backgroundColor:theme , color : txtcolor}}>

<AppContext.Provider value={{theme, setTheme,count, setCount,login, user,setUser,txtcolor,setTxtcolor}}>
    {children}
</AppContext.Provider>
</div>
  ) 
}

export const userApp= ()=> useContext(AppContext);
    