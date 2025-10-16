// UserCard.js
import React from 'react';

const cardStyle = {
  border: '1px solid #ccc',
  borderRadius: '8px',
  padding: '16px',
  width: '250px',
  boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
  fontFamily: 'Arial, sans-serif',
  backgroundColor: '#f9f9f9',
};

const nameStyle = {
  fontSize: '20px',
  fontWeight: 'bold',
  marginBottom: '8px',
};

const ageStyle = {
  color: '#555',
  marginBottom: '8px',
};

const bioStyle = {
  color: '#333',
};

function UserCard({ name, age, bio }) {
  return (
    <div style={cardStyle}>
      <div style={nameStyle}>{name}</div>
      <div style={ageStyle}>Age: {age}</div>
      <div style={bioStyle}>{bio}</div>
    </div>
  );
}

export default UserCard;