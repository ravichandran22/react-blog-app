import React from 'react'

export const Footer = () => {
    return (
        <footer className='fixed bottom-0 w-full bg-gray-500 shadow-md text-white px-3 py-2'>
            <div className='container mx-auto text-center'>
                <p className='text-sm'>© {new Date().getFullYear()} BlogApp. All rights reserved.</p>
            </div>
        </footer>
    )
}
