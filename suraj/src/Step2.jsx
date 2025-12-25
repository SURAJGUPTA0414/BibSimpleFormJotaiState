// import React, { useState } from "react";
// import { formData } from "./store";
// import { useAtom } from "jotai";

// function Step2() {
//   const [form, setForm] = useAtom(formData);
//   const [error,seError] = useState("")
//   console.log(form.email);

//   return (
//     <div>
//       <h1>Enter Email</h1>
//       <input
//         type="text"
//         placeholder="enter email"
//         value={form.email}
//         onChange={(e) => {
//           setForm({ ...form, email: e.target.value });
//           seError('')
//         }}
//       />
//       {error && <p>{error}</p>}
//       <div>
//          <button onClick={()=>{setForm({...form,step:1})}}>prev</button>

//      <button onClick={()=>{
//         if(form.email == ""){
//             seError('enter email')
//         }else if(!form.email.includes('@')){

//               seError('email must contain @')
//         }
//         else{
//             setForm({...form,step:3})
//         }
//      }}>next</button>

//       </div>

//     </div>
//   );
// }

// export default Step2;

import React, { useState } from "react";

import { useAtom } from "jotai";
import { formData } from "./store";

function Step2() {
  const [form, setForm] = useAtom(formData);
  const [error, setError] = useState("");
  console.log(form.email);
  return (
    <div>
      <h1>Step2</h1>

      <label>Enter Email:</label>
      <input
        type="text"
        placeholder="enterEmail"
        value={form.email}
        onChange={(e) => {
          setForm({ ...form, email: e.target.value });
          setError('')
        }}
      />

      <p style={{color:'red'}}>{error}</p>
      <button
        onClick={() => {
          setForm({ ...form, step: 1 });
        }}
      >
        prev
      </button>
      <button
        onClick={() => {
          if (form.email == "") {
            setError("enter Email");
          }else if(!form.email.includes('@')){
            setError('enter @')

          } else {
            setForm({ ...form, step: 3 });
          }
        }}
      >
        next
      </button>
    </div>
  );
}

export default Step2;
