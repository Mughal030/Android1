import React, { useState } from 'react';

const InputArea = ({ onSendMessage }) => {
  const [isListening, setIsListening] = useState(false);

  const handleVoiceInput = () => {
    if (isListening) {
      recognition.stop();
      setIsListening(false);
      return;
    }

    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      onSendMessage({ text: transcript, sender: 'user' });
      setIsListening(false);
    };

    recognition.onerror = (event) => {
      console.error(event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
    setIsListening(true);
  };

  return (
    <div className="input-area">
      <button
        className={`voice-input-button ${isListening ? 'listening' : ''}`}
        onClick={handleVoiceInput}
        aria-label="Activate voice input"
        aria-pressed={isListening}
      >
        {/* Voice icon will go here */}
      </button>
    </div>
  );
};

export default InputArea;
