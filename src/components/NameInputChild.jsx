import { useState } from 'react';

function NameInputChild({ onTransfer }) {
  const [localName, setLocalName] = useState('');

  const handleChange = (e) => {
    const val = e.target.value;
    setLocalName(val);
    onTransfer(val);
  };

  return (
    <div className="glass-panel child-panel child-1">
      <div className="node-badge">Child 1</div>
      <h2>Sender</h2>
      <div className="input-group">
        <label htmlFor="nameInput">Provide data</label>
        <input
          id="nameInput"
          type="text"
          value={localName}
          onChange={handleChange}
          placeholder="Start typing..."
          className="modern-input"
          autoComplete="off"
        />
      </div>
    </div>
  );
}

export default NameInputChild;
