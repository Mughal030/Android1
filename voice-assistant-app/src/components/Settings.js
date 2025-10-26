import React, { useState } from 'react';

const Settings = () => {
  const [voice, setVoice] = useState('Default');
  const [language, setLanguage] = useState('en-US');

  const handleSave = () => {
    // In a real application, you would save these settings to a backend.
    alert('Settings saved!');
  };

  return (
    <div className="settings-container">
      <h2>Settings</h2>
      <label htmlFor="voice-select">
        Voice:
        <select id="voice-select" value={voice} onChange={(e) => setVoice(e.target.value)}>
          <option value="Default">Default</option>
          {/* Add more voice options here */}
        </select>
      </label>
      <label htmlFor="language-select">
        Language:
        <select id="language-select" value={language} onChange={(e) => setLanguage(e.target.value)}>
          <option value="en-US">English (US)</option>
          {/* Add more language options here */}
        </select>
      </label>
      <button onClick={handleSave}>Save</button>
    </div>
  );
};

export default Settings;
