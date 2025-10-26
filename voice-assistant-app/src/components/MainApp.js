import React, { useState, useEffect } from 'react';
import '../App.css';
import './TaskList.css';
import ConversationLog from './ConversationLog';
import InputArea from './InputArea';
import TaskList from './TaskList';
import useTextToSpeech from '../hooks/useTextToSpeech';
import commands from '../commands';

const MainApp = () => {
  const [messages, setMessages] = useState([
    { text: 'Hello! How can I help you today?', sender: 'assistant' },
  ]);
  const [tasks, setTasks] = useState(['Finish project report']);

  const lastMessage = messages[messages.length - 1];
  useTextToSpeech(lastMessage);

  useEffect(() => {
    if (!('SpeechRecognition' in window) && !('webkitSpeechRecognition' in window)) {
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          text: "Your browser doesn't support the Web Speech API. Please use a different browser to use the voice input feature.",
          sender: 'assistant',
        },
      ]);
    }
  }, []);

  const handleSendMessage = (message) => {
    const newMessages = [...messages, message];
    setMessages(newMessages);

    const command = commands.find((cmd) => cmd.match(message.text));
    const responseText = command
      ? command.execute(message.text, { tasks, setTasks })
      : `You said: "${message.text}"`;

    setTimeout(() => {
      const response = { text: responseText, sender: 'assistant' };
      setMessages((prevMessages) => [...prevMessages, response]);
    }, 1000);
  };

  return (
    <>
      <div className="main-content">
        <ConversationLog messages={messages} />
        <TaskList tasks={tasks} />
      </div>
      <InputArea onSendMessage={handleSendMessage} />
    </>
  );
};

export default MainApp;
