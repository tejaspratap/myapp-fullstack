import { useState } from 'react';

export default function Register() {
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [message,setMessage] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/register`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({email,password})
    });
    const data = await res.json();
    setMessage(data.message || 'Registered!');
  }

  return (
    <main style={{textAlign:'center',marginTop:'40px'}}>
      <h2>Register</h2>
      <form onSubmit={handleRegister}>
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} /><br/>
        <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} /><br/>
        <button type="submit">Register</button>
      </form>
      <p>{message}</p>
      <p><a href="/login">Go to Login</a></p>
    </main>
  );
}