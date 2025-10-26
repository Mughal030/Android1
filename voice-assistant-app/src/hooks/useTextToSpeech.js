import { useEffect } from 'react';

const useTextToSpeech = (message) => {
  useEffect(() => {
    if (message && message.sender === 'assistant' && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(message.text);
      window.speechSynthesis.speak(utterance);
    }
  }, [message]);
};

export default useTextToSpeech;
