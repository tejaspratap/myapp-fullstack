import { useEffect, useState } from 'react';
import Router from 'next/router';

export default function Profile() {
  const [message,setMessage] = useState('');

  useEffect(()=>{
    const token = localStorage.getItem('token');
    if(!token) return Router.push('/login');
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/profile`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    .then(res=>res.json())
    .then(data=>setMessage(data.message))
    .catch(()=>setMessage('Error loading profile'));
  },[]);

  return (
    <main style={{textAlign:'center',marginTop:'40px'}}>
      <h2>{message || 'Loading...'}</h2>
      <button onClick={()=>{
        localStorage.removeItem('token');
        Router.push('/login');
      }}>Logout</button>
    </main>
  );
}