// // Ye Original wali react me hmm ese karte hai

// const element = React.createElement('h1',{},'Hello Coder Army');

// // React 18 ka use kar rahe hai aab hmm to ussme ase attach karte hai dom se
// const Reactroot = ReactDOM.createRoot(document.getElementById('root'));
// Reactroot.render(element);



// Isme hum ko jo bhi dena  hai usko object ki tarah dete hai 
const element = React.createElement('h1',{id:"first" , className:"Rahul" , style:{backgroundColor:"blue" , fontSize:"25px" , color:"white"}},'Hello Coder Army');
const element2 = React.createElement('h2',{id:"first" , className:"Rahul" , style:{backgroundColor:"black" , fontSize:"25px" , color:"white"}},'Hello Pandit ji');

const Reactroot = ReactDOM.createRoot(document.getElementById('root'));
Reactroot.render(element); // Ye wala print hoga and jo phele se div ke under hai(<h3> , <p>) bo sab 
// hat jayega kyuki render ka matlab yahi hai phele wale ko hatao aab jo mene diya hai usko daalo.

Reactroot.render(element2); // Ye wala print hoga phele wala(element) sab hat jayega kyuki element2 
// ko render kiya hai 



// Agar mujhe dono ko print karana hai ek sath element and element2 ko to me in dono ko ek sath ek div
// me rakh sakta hu
const div1 = React.createElement('div' , {} , [element , element2]);
Reactroot.render(div1); // ek baar me ek hi single element ko render kar sakte hai 
