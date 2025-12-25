// import React from 'react'
// import { useAtom } from 'jotai';
// import { formData } from './store';

// function Review() {
//     const [form,setForm] = useAtom(formData);
//     console.log(form)
//   return (
//     <div>
//         <h1>Final Review</h1>

//         <p>name : {form.name}</p>
//         <button onClick={()=>{setForm({...form,step:1})}}>edit</button>

//         <p>email : {form.email}</p>
//         <button onClick={()=>{setForm({...form,step:2})}}>edit</button>


//          <button onClick={()=>{setForm({...form,step:2})}}>prev</button>
//         <button onClick={()=>{alert(`form submitted with value ${form.name} ${form.email}`)}}>submit</button>
      
//     </div>
//   )
// }

// export default Review





import React from 'react'

import {useAtom} from 'jotai';
import { formData } from './store';

function Review() {
    const [form,setForm] = useAtom(formData)
  return (
    <div>
      <h1>Review</h1>
      <p>Name : {form.name}</p>
      <button onClick={()=>{setForm({...form,step:1})}}>edit</button>

      <p>Name : {form.email}</p>
      <button onClick={()=>{setForm({...form,step:2})}}>edit</button>

       
     <button onClick={()=>{setForm({...form,step:2})}}>prev</button>
      <button onClick={()=>{alert(`form submitted with data ${form.name}  ${form.email}`)}}>submit</button>
    </div>
  )
}

export default Review
