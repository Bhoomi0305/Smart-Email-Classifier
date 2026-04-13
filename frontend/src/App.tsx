import React, { useEffect, useState } from 'react';
import axios from 'axios';

const App = () => {
  const [emails, setEmails] = useState([]);

  useEffect(() => {
    axios.get('/api/emails').then(res => setEmails(res.data));
  }, []);

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Smart Inbox</h1>
      <div className="grid gap-4">
        {emails.map((email: any) => (
          <div key={email.id} className="p-4 bg-white rounded-lg shadow border-l-4 border-blue-500">
            <span className="text-xs font-bold uppercase px-2 py-1 bg-blue-100 text-blue-700 rounded">
              {email.category}
            </span>
            <p className="mt-2 text-gray-600">{email.snippet}</p>
            <button className="mt-4 text-sm text-blue-600 font-medium">Generate Smart Reply</button>
          </div>
        ))}
      </div>
    </div>
  );
};
export default App;