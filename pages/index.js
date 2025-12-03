import Link from 'next/link';
import React from 'react';
import { Button } from 'antd';
import { useAppContext } from '../contexts/AppContext';

export default function Home() {
  const { theme, setTheme } = useAppContext();
  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  return (
    <div style={{
      minHeight: '100vh',
      padding: '50px 24px',
      background: theme === 'dark' ? 'linear-gradient(135deg, #333 0%, #000 100%)' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <div style={{
        textAlign: 'center',
        borderRadius: '15px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        background: theme === 'dark' ? '#000' : 'rgba(255,255,255,0.95)',
        color: theme === 'dark' ? '#fff' : '#333',
        padding: '40px',
        maxWidth: '500px',
        width: '100%'
      }}>
        <img src="https://media1.tenor.com/m/xwrEEmNxv5gAAAAC/march-7th-evernight.gif" alt="image" style={{ height: '80px', borderRadius: '25px', marginBottom: '20px' }} />
        <h1 style={{ color: theme === 'dark' ? '#fff' : '#333', marginBottom: '16px' }}>
          E-commer(?)
        </h1>
        <p style={{ fontSize: '18px', color: theme === 'dark' ? '#ccc' : '#666', marginBottom: '30px' }}>
          I can't believe it's already over TvT
        </p>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexDirection: 'column', alignItems: 'center' }}>
          <Link href="/products" passHref>
            <Button type="primary" size="large" style={{ height: '50px', fontSize: '16px', borderRadius: '25px', padding: '0 40px' }}>
              Check out these awesome products!
            </Button>
          </Link>
          <Link href="/dashboard" passHref>
            <Button size="large" style={{ height: '50px', fontSize: '16px', borderRadius: '25px', padding: '0 40px', backgroundColor: '#6efd36ff' }}>
              Check out this awesome dashboard!
            </Button>
          </Link>
          <Button size="small" onClick={toggleTheme} style={{ marginTop: '20px' }}>
            Toggle Theme
          </Button>
        </div>
      </div>
    </div>
  );
}
