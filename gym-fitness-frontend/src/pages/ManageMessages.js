import React, { useEffect, useState } from 'react';

const ManageMessages = () => {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    fetch('http://localhost/gym-backend/get_messages.php')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setMessages(data.messages);
        }
      });
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4 text-center">User Contact Messages</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow rounded-lg">
          <thead>
            <tr className="bg-gray-200 text-gray-600 uppercase text-sm leading-normal">
              <th className="py-3 px-6 text-left">Name</th>
              <th className="py-3 px-6 text-left">Email</th>
              <th className="py-3 px-6 text-left">Message</th>
            </tr>
          </thead>
          <tbody className="text-gray-600 text-sm">
            {messages.map((msg, index) => (
              <tr key={index} className="border-b border-gray-200 hover:bg-gray-100">
                <td className="py-3 px-6">{msg.name}</td>
                <td className="py-3 px-6">{msg.email}</td>
                <td className="py-3 px-6">{msg.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageMessages;
