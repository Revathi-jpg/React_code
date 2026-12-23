import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Patients from './Patients'
import Navbar from './Navbar'
import AddDoctor from './AddDoctor'

export default function App() {
  return (
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/'element/>
      <Route path='/patients' element={<Patients/>}/>
      <Route path='/addDoctor' element={<AddDoctor/>}/>
    </Routes>
      
    </BrowserRouter>
  )
}



// import React from 'react'
// import Navbar from './Navbar'
// import DoctorCard from './DoctorCard'
// import AddDoctor from './AddDoctor'
// import Patients from './Patients'
// import Doctors from './Doctors'

// export default function App() {
//   return (
//     <div>
//       {/* <Navbar/> */}
//       <Patients/>
//       {/* <Doctors/> */}

//       {/* <AddDoctor/>  */}
//       {/* Doctors logic */}

//        {/* <DoctorCard name="radhi" age="28" gender="female" specialization="heart"/>
//       <DoctorCard name="neeru" age="18" gender="female" specialization="kindey"/>
//       <DoctorCard name="reena" age="30" gender="female" specialization="general doctor"/>  */}

//     </div>
//   )
// }
