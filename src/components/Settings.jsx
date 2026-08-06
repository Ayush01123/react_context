import React from 'react'
import { userApp } from '../AppContext'


function Settings() {
    const {theme, setTheme,count,setCount,txtcolor,setTxtcolor} = userApp();
  return (
    <div>
<h2>Settings :</h2>
<p>Theme : {theme}</p>
<button onClick={()=>
{if (theme==="black"){
setTheme("wheat");
setTxtcolor("black");
}
else{
  
setTheme("black");
setTxtcolor("white");

}
}}>Change Theme</button>
<p>Count : {count}</p>
<button onClick={()=>setCount(c=>c+1)}>Incremet</button>
    </div>
  )
}

export default Settings