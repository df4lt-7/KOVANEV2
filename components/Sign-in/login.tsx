import React from 'react'
import {LiquidSurface} from '@/components/usages/GlassPanel'

const Login = () => {
    return (
        <LiquidSurface>
            <div className='flex flex-col items-center justify-center min-h-screen text-black bg-gray-50'>
                <form className='border text-black rounded-lg w-full max-w-sm'>
                    <h1 className='text-xl text-center py-5 font-bold'>Sign In</h1>
                </form>
            </div>
        </LiquidSurface>
    )
}
export default Login
