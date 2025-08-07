import logo from './logo.svg';
import './App.css';
import React,{useEffect, useState} from 'react';
import navbar from './components/navbar';
function App() {

  const [count, setCount] = useState(100);
  const [color, setcolor] = useState(0);
  useEffect(() => {
alert("i will run on every render")
  },[])

   useEffect(() => {
alert("count was chanded")
setcolor(color+1)
  },[count])

  

  return (
  <>
  <navbar color={"navy"+"blue "+ color}/>
  <div>this count is {count}</div>
<button onClick={()=>{setCount(count+1)
}}>click me</button>
  </>
  );
}

export default App;
