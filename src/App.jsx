import React, { useState } from 'react'
import Header from './components/Header'
import ChatMessage from './components/ChatMessage'
import { formatTime, getRandomResponse } from './Utilities/ChatUtilities';
import LoadingIndicater from './components/LoadingIndicater';
import ChatInput from './components/ChatInput';
import { generateContent } from './services/geminiAPI';

function App (){

  const [darkMode, setDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const[input, setInput] = useState("");
  const [messages, setMessages] = useState([{
    id: 1,
    text: "Hello, how can I help you?",
    sender: "bot",
    timestamp: new Date(),
  }]);

  const toggleDarkMode = ()=>{
    setDarkMode(!darkMode)
  };

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
    // ✅ wait for Gemini API response
    const botReply = await generateContent(input);

    const botMessage = {
      id: (Date.now() + 1).toString(),
      text: botReply, // <-- use the awaited response here
      sender: "bot",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, botMessage]);
  } catch (error) {
    const errorMessage = {
      id: (Date.now() + 1).toString(),
      text: "Sorry, something went wrong while fetching the response.",
      sender: "bot",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, errorMessage]);
  } finally {
    setIsLoading(false);
  }
};



  return (
    <div className='flex flex-col h-screen'>
      <Header toggleDarkMode={toggleDarkMode} darkMode={darkMode}/>
      <div className='flex-1 overflow-y-auto p-4 md:p-6'>
        <div className='max-w-5xl mx-auto space-y-4'>
          {messages.map((message) =>{
            return (
            <ChatMessage 
            key={message.id}
            darkMode={darkMode} 
            messages={message} 
            formatTime={formatTime}/>
          )
          })}
          {isLoading && <LoadingIndicater darkMode={darkMode} />}
        </div>
      </div>

      <div className=''>
        <ChatInput 
          darkMode={darkMode}
          input={input}
          setInput={setInput}
          loading={isLoading}
          handleSendMessage={handleSendMessage}
        />
      </div>
    </div>
  )
}

export default App