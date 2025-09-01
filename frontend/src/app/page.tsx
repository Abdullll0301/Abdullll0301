'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import axios from 'axios';

interface Show {
  name: string;
  date: string;
  venue: string;
  time: string;
}

interface Ticket {
  name: string;
  price: number;
  benefits: string[];
}

interface Config {
  show: Show;
  tickets: Ticket[];
}

export default function Home() {
  const [config, setConfig] = useState<Config | null>(null);

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/tickets/config');
        setConfig(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchConfig();
  }, []);

  if (!config) {
    return <div>Loading...</div>;
  }

  return (
    <div className="bg-gray-100 min-h-screen">
      <header className="bg-white shadow">
        <div className="container mx-auto px-6 py-4">
          <h1 className="text-3xl font-bold text-gray-800">{config.show.name}</h1>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Show Details</h2>
          <p className="text-gray-600 mb-2"><strong>Date:</strong> {config.show.date}</p>
          <p className="text-gray-600 mb-2"><strong>Venue:</strong> {config.show.venue}</p>
          <p className="text-gray-600"><strong>Time:</strong> {config.show.time}</p>
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-4">Available Tickets</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {config.tickets.map((ticket) => (
            <div key={ticket.name} className="bg-white rounded-lg shadow-lg p-8 flex flex-col">
              <h3 className="text-xl font-bold text-gray-800 mb-4">{ticket.name}</h3>
              <p className="text-3xl font-bold text-gray-800 mb-4">${ticket.price}</p>
              <ul className="text-gray-600 mb-8 flex-grow">
                {ticket.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center mb-2">
                    <svg className="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                    {benefit}
                  </li>
                ))}
              </ul>
              <Link href={`/checkout?ticketType=${ticket.name}`}>
                <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded w-full">
                  Buy Ticket
                </button>
              </Link>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
