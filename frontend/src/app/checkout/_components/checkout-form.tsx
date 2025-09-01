'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import axios from 'axios';

export default function CheckoutForm() {
  const searchParams = useSearchParams();
  const ticketTypeParam = searchParams.get('ticketType');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phoneNumber: '',
    ticketType: ticketTypeParam || 'Regular',
    quantity: 1,
  });

  const { name, email, phoneNumber, ticketType, quantity } = formData;

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      // In a real application, you would use Stripe Elements to create a paymentMethodId
      const paymentMethodId = 'pm_card_visa'; // Dummy payment method ID

      const res = await axios.post('http://localhost:5000/api/tickets', { ...formData, paymentMethodId });
      const orderId = res.data.ticketNumber;
      const message = `Hi, I’ve purchased ${quantity} ${ticketType} ticket(s) for The Greatest Show. Here are my details: ${orderId}.`;
      const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
      window.location.href = whatsappUrl;
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Checkout</h1>
      <form onSubmit={onSubmit} className="bg-white rounded-lg shadow-lg p-8">
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
            Name
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="name"
            type="text"
            placeholder="John Doe"
            name="name"
            value={name}
            onChange={onChange}
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
            Email
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="email"
            type="email"
            placeholder="john.doe@example.com"
            name="email"
            value={email}
            onChange={onChange}
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="phoneNumber">
            Phone Number
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="phoneNumber"
            type="tel"
            placeholder="123-456-7890"
            name="phoneNumber"
            value={phoneNumber}
            onChange={onChange}
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="ticketType">
            Ticket Type
          </label>
          <select
            id="ticketType"
            name="ticketType"
            value={ticketType}
            onChange={onChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          >
            <option value="Regular">Regular</option>
            <option value="VIP">VIP</option>
            <option value="Table for 4">Table for 4</option>
          </select>
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="quantity">
            Quantity
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="quantity"
            type="number"
            name="quantity"
            value={quantity}
            onChange={onChange}
            min="1"
            required
          />
        </div>

        <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">
                Payment Details
            </label>
            <div className="bg-gray-200 p-4 rounded-lg">
                <p className="text-gray-600">This is a dummy payment section. In a real application, you would use Stripe Elements here.</p>
                <p className="text-gray-600">For this demo, we are using a test card.</p>
            </div>
        </div>

        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          type="submit"
        >
          Purchase
        </button>
      </form>
    </div>
  );
}
