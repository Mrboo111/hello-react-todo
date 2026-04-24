// src/Greeting.jsx
function Greeting({ name }) {
  return (
    <div style={{ 
      border: '2px solid #646cff', 
      padding: '10px', 
      borderRadius: '8px', 
      margin: '10px 0' 
    }}>
      <p>こんにちは、<strong>{name}</strong>さん！</p>
      <p>React 19 の世界へようこそ。</p>
    </div>
  );
}

export default Greeting;