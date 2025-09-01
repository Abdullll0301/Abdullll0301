'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';

interface Ticket {
  _id: string;
  name: string;
  email: string;
  ticketType: string;
  quantity: number;
  ticketNumber: string;
}

export default function Admin() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [notification, setNotification] = useState('');

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/tickets');
        setTickets(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchTickets();
  }, []);

  const filteredTickets = tickets.filter(
    (ticket) =>
      ticket.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.ticketNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const resendEmail = async (id: string) => {
    try {
      await axios.post(`http://localhost:5000/api/tickets/${id}/resend`);
      setNotification('Email resent successfully');
      setTimeout(() => setNotification(''), 3000);
    } catch (err) {
      console.error(err);
      setNotification('Failed to resend email');
      setTimeout(() => setNotification(''), 3000);
    }
  };

  return (
    <div className="container mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Admin Dashboard</h1>
      {notification && (
        <div className="bg-blue-100 border-t border-b border-blue-500 text-blue-700 px-4 py-3 mb-4" role="alert">
          <p className="font-bold">{notification}</p>
        </div>
      )}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search by email or ticket number"
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="bg-white rounded-lg shadow-lg p-8">
        <table className="w-full">
          <thead>
            <tr>
              <th className="text-left py-2">Name</th>
              <th className="text-left py-2">Email</th>
              <th className="text-left py-2">Ticket Type</th>
              <th className="text-left py-2">Quantity</th>
              <th className="text-left py-2">Ticket Number</th>
              <th className="text-left py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTickets.map((ticket) => (
              <tr key={ticket._id}>
                <td className="py-2">{ticket.name}</td>
                <td className="py-2">{ticket.email}</td>
                <td className="py-2">{ticket.ticketType}</td>
                <td className="py-2">{ticket.quantity}</td>
                <td className="py-2">{ticket.ticketNumber}</td>
                <td className="py-2">
                  <button
                    onClick={() => resendEmail(ticket._id)}
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded text-sm"
                  >
                    Resend Email
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
