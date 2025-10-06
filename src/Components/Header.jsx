import React from 'react'
import { NavLink } from 'react-router-dom';

export const Header = () => {
    const linkClass = ({ isActive }) =>
        isActive
            ? "text-yellow-400 font-semibold" // Active style
            : "hover:text-gray-300";

    return (
        <header className='bg-gray-500 shadow-md text-white'>
            <div className='container mx-auto flex justify-between items-center px-3 py-2'>
                <NavLink to="/" className="font-bold text-2xl">Blog App</NavLink>

                <nav className='flex space-x-4'>
                    <NavLink to="/create" className={linkClass}>Create Post</NavLink>
                </nav>
            </div>
        </header>
    )
}
