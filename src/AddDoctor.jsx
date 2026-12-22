import React,{useState} from 'react'

export default function AddDoctor() {
    const [name,setName]=useState("")
    const [salary,setSalary]=useState("")
    const [age,setAge]=useState("")
    const [gender,setGender]=useState("")
    const [specialization,setSpecialization]=useState("")
    function handleSubmit(){
        console.log(name,salary,age,gender,specialization)
    }
  return (
    
      <div className="container-fuild ">
        <div className='col-12 col-md-6'>
      <div className=' mb-3 '>
        <label htmlFor=''className='form-label'>Enter your Doctor Name:</label>
          <input type="text"  className="form-control" placeholder='Enter Doctor Name'name='name' onChange={(e)=>setName(e.target.value)}/>
           </div>
        <div className=' mb-3 '>
          <label htmlFor=''className='form-label'>Enter your Doctor salary:</label>
          <input type="text" className='form-control' placeholder='Enter Doctor salary'name='salary' onChange={(e)=>setSalary(e.target.value)}/>
          </div>
          <div className=' mb-3 '>
          <label htmlFor=''className='form-label'>Enter your Doctor Age:</label>
          <input type="text"  className ="form-control" placeholder='Enter Doctor age'name='age' onChange={(e)=>setAge(e.target.value)}/>
          </div>
          <div className=' mb-3 '>

          <label htmlFor=''className='form-label'>Enter your Doctor Gender:   </label>
          <input type="text"  className="form-control" placeholder='Enter Doctor gender'name='gender' onChange={(e)=>setGender(e.target.value)}/>
          </div>
          <div className=' mb-3 '>

          <label htmlFor=''className='form-label'>Enter your Doctor Specialization:   </label>
          <input type="text" className='form-control' placeholder='Enter specialization'name='specialization' onChange={(e)=>setSpecialization(e.target.value)}/>
          </div>
        <button className='btn btn-primary' onClick={handleSubmit}>Submit</button>
</div>
      </div>
     
  

      
    
  )
}
