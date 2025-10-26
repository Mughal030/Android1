import React from 'react';
import './Message.css';

const Message = ({ message }) => {
  const { text, sender } = message;
  const messageClass = sender === 'user' ? 'user-message' : 'assistant-message';

  return (
    <div className={`message ${messageClass}`}>
      <p>{text}</p>
    </div>
  );
};

export default Message;
