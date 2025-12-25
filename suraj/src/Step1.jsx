// import React, { useState } from "react";
// import { formData } from "./store";
// import { useAtom } from "jotai";

// function Step1() {
//   const [form, setForm] = useAtom(formData);
//   const [error,setError] = useState('')
//   console.log(form.name);

//   return (
//     <div>
//       <h1>Enter Name</h1>
//       <input
//         type="text"
//         placeholder="enter name"
//         value={form.name}
        
//         onChange={(e) => {
//           setForm({ ...form, name: e.target.value });
//           setError("");
//         }}
//       />

//       {error && <p>{error}</p>}

//       <div>
//          <button disabled={form.step === 1}>prev</button>
//       <button onClick={()=>{
//         if(form.name == ""){
//             setError('Name is require')
//         }else{
//             setForm({...form,step:2})
//         }
//       }}>next</button>
//       </div>
     
//     </div>
//   );
// }

// export default Step1;









import React, { useState } from 'react'



import { formData } from './store'
import {useAtom} from 'jotai'

function Step1() {

    const [form,setForm] = useAtom(formData);
    const [error,setError] = useState('')
    console.log(form.name)


  return (
    <div>
      <h1>Step1</h1>

       <label>Enter Name:</label>
      <input type="text" placeholder='enterName' value={form.name} onChange={(e)=>{setForm({...form,name : e.target.value});setError('')}}/>
     <p style={{color:'red'}}>{error}</p>

      <button disabled={form.step === 1}>prev</button>
      <button onClick={()=>{
        if(form.name == ""){
            setError('Enter name')

        }else{
            setForm({...form,step:2})
        }
      }}>next</button>
    </div>
  )
}

export default Step1
