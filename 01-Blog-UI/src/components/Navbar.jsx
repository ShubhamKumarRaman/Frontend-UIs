import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <nav className='bg-white shadow-sm border-b'>
            <div className='max-w-5xl mx-auto px-4 py-4 flex items-center justify-between'>
                <Link
                    to="/"
                    className="text-xl font-bold text-blue-600"
                >
                    Articles</Link>
                <Link
                    to="/"
                    className="text-sm text-gray-600 hover:text-blue-600 transition"
                >
                    Home</Link>
            </div>
        </nav>
    )
}

export default Navbar
