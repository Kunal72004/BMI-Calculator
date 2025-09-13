
import { useState } from 'react'
import './App.css'

function App() {
  const [hieght, setHieght] = useState(0);
  const [weight, setWeight] = useState(0);
  const [bmi, setBmi] = useState('');
  const [message, setMessage] = useState('');

  const calBmi = (e)=>{
    e.preventDefault();
    if(weight == 0 || hieght==0){
      alert("enter valid hieght and weight");
    }else{
      let bmi = weight/(hieght*hieght)*703;
      setBmi(bmi.toFixed(1));
      if(bmi<=25)setMessage("You are under Weight");
      else if(bmi >= 25 && bmi <= 30)setMessage("You are Healthy");
      else setMessage("You are over Weight");
    }
  }

  const reload = ()=>{
    window.location.reload();
  }
  
  return (
   <div className='flex w-full mt-10 justify-center items-center'>
    <form onSubmit={calBmi} className='flex flex-col w-[500px] h-[350px] gap-3 p-4 justify-center items-center bg-blue-200' action="">
      <div>
        <label htmlFor="">Height </label><br />
        <input className='border-4 border-black-900 px-2' value={hieght} onChange={(e)=>setHieght(e.target.value)} type="text" placeholder='Enter your height' />
      </div>
      <div>
        <label htmlFor="">weight</label><br />
        <input className='border-4 border-black-900 px-2' value={weight} onChange={(e)=>setWeight(e.target.value)}  type="text" placeholder='Enter your weight' />
      </div>
      <div className='flex flex-row gap-5'>
        <button  className='bg-black text-white p-2 rounded-md ' type='submit'>submit</button>
        <button  className='bg-blue-600 text-white p-2 rounded-md ' type='submit' onClick={reload}>reload</button>
      </div>
      
      <h3>BMi value is : {bmi}</h3>
      <p>{message}</p>
    </form>
   </div>
  )
}

export default App
