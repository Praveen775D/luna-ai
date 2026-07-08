import {
useState
} from "react";


import Home from "./pages/Home";

import Landing from "./pages/Landing";

import Setup from "./pages/Setup";



function App(){


const [screen,setScreen]=useState(

localStorage.getItem("luna_ready")

?
"home"
:
"landing"

);




if(screen==="landing"){

return (

<Landing

onContinue={()=>setScreen("setup")}

/>

);

}



if(screen==="setup"){


return (

<Setup

complete={()=>{

localStorage.setItem(
"luna_ready",
"true"
);


setScreen("home");


}}

/>

);

}




return <Home/>;


}


export default App;