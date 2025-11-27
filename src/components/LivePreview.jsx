import { useState } from 'react';

function LivePreview() {
  const [text, setText] = useState('');

  return (
    <div style={{ margin: '10px 0', padding: '10px', border: '1px dashed #ccc' }}>
      <h3>Live Preview</h3>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something..."
        style={{ padding: '5px', width: '200px' }}
      />
      <p>You typed: <strong>{text || "nothing yet..."}</strong></p>
    </div>
  );
}

export default LivePreview;
