import React from 'react';
import Message from './Message';

const ConversationLog = ({ messages }) => {
  return (
    <div className="conversation-log">
      {messages.map((message, index) => (
        <Message key={index} message={message} />
      ))}
    </div>
  );
};

export default ConversationLog;
