'use client';

import { useRole } from '@/components/RoleContext';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function LoginPage() {
  const { login } = useRole();
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<'user' | 'publisher'>('user');

  const handleLogin = () => {
    login(selectedRole);
    if (selectedRole === 'user') router.push('/user/dashboard');
    else router.push('/publisher/dashboard');
  };

  return (
    <div className="container" style={{ textAlign: 'center', marginTop: '100px' }}>
      <h2>Login</h2>
      <div style={{ margin: '20px 0' }}>
        <label>
          <input
            type="radio"
            name="role"
            value="user"
            checked={selectedRole === 'user'}
            onChange={() => setSelectedRole('user')}
          />
          User
        </label>
        <label style={{ marginLeft: '20px' }}>
          <input
            type="radio"
            name="role"
            value="publisher"
            checked={selectedRole === 'publisher'}
            onChange={() => setSelectedRole('publisher')}
          />
          Publisher
        </label>
      </div>
      <button className="btn" onClick={handleLogin}>Login</button>
    </div>
  );
}
