import { useEffect, useState } from 'react';
import { setToken } from '../libs/api.js';

export default function TokenBar() {
  const [token, update] = useState(localStorage.getItem('token') || '');

  useEffect(() => {
    setToken(token);
  }, [token]);

  return (
    <div>
      <label>Token: </label>
      <input
      className="border border-gray-300 rounded px-2 py-1"
        type="text"
        value={token}
        onChange={(e) => update(e.target.value)}
        placeholder="your-secret-token"
      />
    </div>
  );
}
