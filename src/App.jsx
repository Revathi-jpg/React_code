import React from 'react'
import Navbar from './Navbar'
import DoctorCard from './DoctorCard'
import AddDoctor from './AddDoctor'
import Patients from './Patients'
import Doctors from './Doctors'

export default function App() {
  return (
    <div>
      {/* <Navbar/> */}
      <Patients/>
      {/* <Doctors/> */}

      {/* <AddDoctor/>  */}
      {/* Doctors logic */}

       {/* <DoctorCard name="radhi" age="28" gender="female" specialization="heart"/>
      <DoctorCard name="neeru" age="18" gender="female" specialization="kindey"/>
      <DoctorCard name="reena" age="30" gender="female" specialization="general doctor"/>  */}

    </div>
  )
}
