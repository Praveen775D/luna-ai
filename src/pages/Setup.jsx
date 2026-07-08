import {
useState
}
from "react";


function Setup({complete}){


const [name,setName]=useState("");

const [assistant,setAssistant]=useState("Luna");



function saveSetup(){


localStorage.setItem(
"luna_setup",
JSON.stringify({

name,
assistant

})
);


complete();

}



return (

<div className="setup-container">


<h1>
Customize Luna
</h1>


<input

placeholder="Your Name"

value={name}

onChange={
(e)=>setName(e.target.value)
}

/>



<input

placeholder="Assistant Name"

value={assistant}

onChange={
(e)=>setAssistant(e.target.value)
}

/>



<button
onClick={saveSetup}
>

Continue

</button>


</div>

);


}


export default Setup;