import React from 'react'

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="max-w-[1400px] px-4 sm:px-8 py-8 mx-auto font-poppins">
        {children}
    </main>
  )
}

export default Layout