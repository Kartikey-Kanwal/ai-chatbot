import { Bot, Moon, Sparkles, Sun } from 'lucide-react'
import React from 'react'

function Header({darkMode, toggleDarkMode}) {
  return (
    <div>
        <header className={`${darkMode ? "bg-gray-700 text-white" : "bg-white" } shadow-lg py-4 px-6 border-b ${darkMode ? "border-gray-600" : "border-gray-200"}`}>
            <div className='flex items-center justify-between max-w-5xl mx-auto'>
                
                {/* Left Side Content */}

                <div className='flex items-center space-x-3'>
                    <div className='p-2 bg-linear-to-r from-purple-600 to-indigo-500 rounded-full'>
                        <Bot className='h-6 w-6 text-white'/>
                    </div>
                    <h1 className='text-xl font-bold'>Chat-Mate</h1>
                </div>

                {/* Right Side Content */}

                <div className='flex items-center space-x-4'>
                    <div className='flex items-center space-x-1 px-3 py-1 rounded text-sm font-medium'>
                        <Sparkles className={`${darkMode ? "text-indigo-400" : "text-indigo-600" }h-5 w-5`}/>
                        <span className={`${darkMode ? "text-indigo-300" : "text-indigo-700"} text-sm font-medium`}>AI Powered</span>
                    </div>
                    <button className={`p-2 rounded-full cursor-pointer ${darkMode ? "bg-gray-800 text-yellow-400" : "bg-indigo-100 text-indigo-700"}`}
                    onClick={toggleDarkMode}>

                        {darkMode ? <Sun /> : <Moon />}
                    </button>
                </div>
                
            </div>
        </header>
    </div>
  )
}

export default Header