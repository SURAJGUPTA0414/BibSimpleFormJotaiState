
// import './App.css'
// import Review from './Review'

// import { useAtom } from 'jotai';
// import { formData } from './store';
// import Step1 from './Step1';
// import Step2 from './Step2';


// function App() {
 

//  const [form] = useAtom(formData);
//  console.log('App',form.step)



//   return (
//     <>
//     {/* <p>{count}</p>
//     <button onClick={()=>{setCount(count+1)}}>increamnet</button> */}
//       <h1>HI Suraj</h1>
     
//      {form.step === 1 && <Step1 />}
//        {form.step === 2 &&  <Step2 />}
//       {form.step === 3 && <Review />} 
//     </>
//   )
// }

// export default App













import React from 'react'
import Step1 from './Step1'
import Step2 from './Step2'
import Review from './Review'
import { useAtom } from 'jotai';
import { formData } from './store';

function App() {
  const [form,setForm] = useAtom(formData)
  return (
    <div>
      <h1>App</h1>
     { form.step === 1 && <Step1 />}
      {form.step === 2 && <Step2 />}
      {form.step === 3 && <Review />}
    </div>
  )
}

export default App
