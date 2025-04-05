import MyBookingList from '@/components/user/my-booking-list'
import React from 'react'

const MyBookingPage = () => {
  return (
    <section className="font-poppins flex-grow space-y-4">
      <h1 className="font-semibold text-2xl">Bookings</h1>
      <MyBookingList/>
    </section>
  )
}

export default MyBookingPage