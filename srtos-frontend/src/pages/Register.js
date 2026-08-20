import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

function Register({ onRegisterSuccess, onSwitchToLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const result = await register(email, password, firstName, lastName);
    if (result.success) {
      onRegisterSuccess(result.user);
    } else {
      setError(result.error || 'Registration failed');
    }
    setLoading(false);
  };

  return (
    <div style={{display:'flex',justifyContent:'center',alignItems:'center',minHeight:'100vh',backgroundColor:'#f5f5f5'}}>
      <div style={{backgroundColor:'white',padding:'40px',borderRadius:'8px',boxShadow:'0 2px 10px rgba(0,0,0,0.1)',width:'100%',maxWidth:'400px'}}>
        <h1>Create Account</h1>
        <form onSubmit={handleSubmit}>
          <div style={{marginBottom:'20px'}}>
            <label>First Name</label>
            <input type="text" value={firstName} onChange={(e)=>setFirstName(e.target.value)} style={{width:'100%',padding:'10px',border:'1px solid #ddd',borderRadius:'4px'}} />
          </div>
          <div style={{marginBottom:'20px'}}>
            <label>Last Name</label>
            <input type="text" value={lastName} onChange={(e)=>setLastName(e.target.value)} style={{width:'100%',padding:'10px',border:'1px solid #ddd',borderRadius:'4px'}} />
          </div>
          <div style={{marginBottom:'20px'}}>
            <label>Email</label>
            <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required style={{width:'100%',padding:'10px',border:'1px solid #ddd',borderRadius:'4px'}} />
          </div>
          <div style={{marginBottom:'20px'}}>
            <label>Password</label>
            <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required style={{width:'100%',padding:'10px',border:'1px solid #ddd',borderRadius:'4px'}} />
          </div>
          {error && <p style={{color:'red'}}>{error}</p>}
          <button type="submit" disabled={loading} style={{width:'100%',padding:'10px',backgroundColor:'#1769aa',color:'white',border:'none',borderRadius:'4px',cursor:'pointer'}}>Register</button>
        </form>
        <p style={{textAlign:'center',marginTop:'20px'}}>
          Already have account? <button type="button" onClick={onSwitchToLogin} style={{background:'none',border:'none',color:'#1769aa',cursor:'pointer',textDecoration:'underline'}}>Login</button>
        </p>
      </div>
    </div>
  );
}

export default Register;