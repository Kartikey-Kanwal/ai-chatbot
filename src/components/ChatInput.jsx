import { Send } from 'lucide-react'
import React from 'react'

function ChatInput({darkMode, input, setInput, loading, handleSendMessage}) {

  return (
    <div className={`${darkMode ? "bg-gray-700 border-t border-gray-600" : 
    "bg-white border-t border-gray-200"} p-4`}>
        <div className='max-w-5xl mx-auto'>
            <div className='flex items-center space-x-3'>
                <input type='text'
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e)=> {
                  if(e.key === "Enter" && !e.shiftKey){
                    e.preventDefault()
                    handleSendMessage()
                  }
                }}
                placeholder='Start typing, I’ll handle the rest... ✨'
                className={`flex-1 border ${darkMode ? "bg-gray-700 border-gray-600 text-white placeholder-gray-300" :
                "bg-white border-gray-200 text-gray-800"}
                rounded-full px-5 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent`}></input>
                <button onClick={handleSendMessage} disabled={loading || !input.trim()}
                className={`p-3 rounded-full transition-colors shadow-md cursor-pointer`}>
                    <Send className={`${darkMode ? "text-white" : "text-gray-800"}`}/>
                </button>
            </div>
        </div>
    </div>
  )

}

export default ChatInput