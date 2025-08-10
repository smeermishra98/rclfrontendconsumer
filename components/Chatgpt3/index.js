import React, { useState } from 'react'
import { useSelector } from "react-redux";
import LoginButton from "../loginButton/loginButton";

const Chat = () => {
  const data = useSelector((state) => state.loginPageSlice);
  const [ messages, setMessages ] = useState([
    { id: 1, text: 'Hello, how can I help you today?' },
    { id: 2, text: 'Hi, I need assistance with setting up my account.' },
  ])
  const [ inputValue, setInputValue ] = useState('')
  const handleSubmit = (e) => {
    e.preventDefault()

    if (!inputValue) return

    setMessages([
      ...messages,
      { id: messages.length + 1, text: inputValue },
    ])

    setInputValue('')
  }

  return (
    <div>
      {!data?.userDetails?.user && (
        <LoginButton message="Please login to Start Chatgpt3" />
      )}
      {data?.userDetails?.user && (
        <>
      <h2>Chat</h2>

      <div className="chat-messages">
        { messages.map(({ id, text }) => (
          <div key={id}>{text}</div>
        ))}
      </div>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />

        <button type="submit">Send</button>
      </form>
      </>
      )}
    </div>
  )
}

export default Chat
