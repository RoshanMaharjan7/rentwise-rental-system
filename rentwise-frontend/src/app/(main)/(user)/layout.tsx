import UserSidebar from '@/components/user/UserSidebar'
import React from 'react'

const Layout = ({
    children,
}:{
    children: React.ReactNode
}) => {
  return (
    <main className='max-w-[1400px] px-4 sm:px-8 py-8 mx-auto gap-x-8 font-poppins flex'>
        <UserSidebar/>
        {children}
    </main>
  )
}

export default Layout