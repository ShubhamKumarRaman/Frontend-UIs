import React from 'react'
import Navbar from './Navbar'
const Layout = ({ children }) => {
    return (
        <div className='min-h-screen flex flex-col bg-gray-50'>
            <Navbar />
            <main className='flex-1 max-w-5xl w-full mx-auto px-4 py-8'>
                {children}
            </main>
            <footer className='text-center text-sm text-gray-500 py-6 border-t bg-white'>
                {new Date().getFullYear()} Articles App
            </footer>
        </div>
    )
}

export default Layout
