import "../styles/landing.css";


function Landing({onContinue}) {


return (

<div className="landing-container">


<div className="luna-logo">
🌙
</div>


<h1>
Welcome to Luna
</h1>


<p>
Your privacy-first AI desktop assistant
</p>


<div className="landing-features">


<div className="feature-card">

<h3>
🔒 Local AI
</h3>

<p>
Your data stays on your device
</p>

</div>



<div className="feature-card">

<h3>
🧠 Smart Memory
</h3>

<p>
Luna learns your preferences
</p>

</div>



<div className="feature-card">

<h3>
⚡ Automation
</h3>

<p>
Control your digital workspace
</p>

</div>


</div>



<button 
className="start-btn"
onClick={onContinue}
>

Get Started

</button>


</div>

);

}


export default Landing;