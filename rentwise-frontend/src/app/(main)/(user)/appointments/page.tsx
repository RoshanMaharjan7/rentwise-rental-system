import MyAppointmentList from '@/components/user/my-appointment-list'
import React from 'react'

const MyAppointmentPage = () => {
  return (
    <section className="font-poppins flex-grow space-y-4">
      <h1 className="font-semibold text-2xl">Appointments</h1>
      <MyAppointmentList/>
    </section>
  )
}

export default MyAppointmentPage