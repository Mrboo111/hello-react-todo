// src/components/UserProfile.jsx
function UserProfile({ name, role, description, imageUrl }) {
  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: '12px',
      padding: '16px',
      margin: '10px',
      maxWidth: '300px',
      backgroundColor: '#f9f9f9',
      color: '#333'
    }}>
      <img 
        src={imageUrl} 
        alt={name} 
        style={{ width: '100%', borderRadius: '8px' }} 
      />
      <h2 style={{ margin: '12px 0 4px' }}>{name}</h2>
      <p style={{ color: '#646cff', fontWeight: 'bold' }}>{role}</p>
      <p style={{ fontSize: '0.9rem' }}>{description}</p>
    </div>
  );
}

export default UserProfile;