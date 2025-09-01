const express = require('express');
const router = express.Router();
const Ticket = require('../models/Ticket');
const qrcode = require('qrcode');
const sendEmail = require('../utils/email');
const config = require('../config');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

// @route   GET api/tickets/config
// @desc    Get show config
// @access  Public
router.get('/config', (req, res) => {
  res.json(config);
});

// @route   POST api/tickets
// @desc    Create a ticket
// @access  Public
router.post('/', async (req, res) => {
  const { name, email, phoneNumber, ticketType, quantity, paymentMethodId } = req.body;

  try {
    // In a real application, you would calculate the amount based on the ticket type and quantity.
    const amount = config.tickets.find(t => t.name === ticketType).price * quantity;

    // Create a payment intent with Stripe
    // This is a placeholder for the payment logic.
    // In a real application, you would create a PaymentIntent and confirm it on the client side.
    // For this example, we'll assume the payment is successful.
    /*
    const paymentIntent = await stripe.paymentIntents.create({
        amount: amount * 100, // amount in cents
        currency: 'usd',
        payment_method: paymentMethodId,
        confirm: true,
    });
    */

    const ticketNumber = `TKT-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    const qrCodeDataUrl = await qrcode.toDataURL(ticketNumber);

    const newTicket = new Ticket({
      name,
      email,
      phoneNumber,
      ticketType,
      quantity,
      ticketNumber,
      qrCode: qrCodeDataUrl,
    });

    const ticket = await newTicket.save();

    // Send confirmation email
    const message = `
      <h1>Your Ticket Purchase Confirmation</h1>
      <p>Hi ${name},</p>
      <p>Thank you for purchasing a ticket for our show.</p>
      <h2>Show Details:</h2>
      <p><strong>Show Name:</strong> ${config.show.name}</p>
      <p><strong>Date:</strong> ${config.show.date}</p>
      <p><strong>Venue:</strong> ${config.show.venue}</p>
      <p><strong>Time:</strong> ${config.show.time}</p>
      <h2>Your Ticket Details:</h2>
      <p><strong>Ticket Type:</strong> ${ticketType}</p>
      <p><strong>Quantity:</strong> ${quantity}</p>
      <p><strong>Ticket Number:</strong> ${ticketNumber}</p>
      <p>Please find your QR code attached to this email.</p>
    `;

    const attachments = [{
        filename: 'ticket.png',
        path: qrCodeDataUrl,
        cid: 'qrcode'
    }]

    await sendEmail({
      email,
      subject: `Your Ticket for ${config.show.name}`,
      message,
      attachments
    });

    res.json(ticket);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/tickets
// @desc    Get all tickets
// @access  Public
router.get('/', async (req, res) => {
  try {
    const tickets = await Ticket.find();
    res.json(tickets);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST api/tickets/:id/resend
// @desc    Resend a ticket email
// @access  Public
router.post('/:id/resend', async (req, res) => {
    try {
        const ticket = await Ticket.findById(req.params.id);
        if (!ticket) {
            return res.status(404).json({ msg: 'Ticket not found' });
        }

        const { name, email, ticketType, quantity, ticketNumber, qrCode } = ticket;

        // Send confirmation email
        const message = `
            <h1>Your Ticket Purchase Confirmation</h1>
            <p>Hi ${name},</p>
            <p>Here is a copy of your ticket for our show.</p>
            <h2>Show Details:</h2>
            <p><strong>Show Name:</strong> ${config.show.name}</p>
            <p><strong>Date:</strong> ${config.show.date}</p>
            <p><strong>Venue:</strong> ${config.show.venue}</p>
            <p><strong>Time:</strong> ${config.show.time}</p>
            <h2>Your Ticket Details:</h2>
            <p><strong>Ticket Type:</strong> ${ticketType}</p>
            <p><strong>Quantity:</strong> ${quantity}</p>
            <p><strong>Ticket Number:</strong> ${ticketNumber}</p>
            <p>Please find your QR code attached to this email.</p>
        `;

        const attachments = [{
            filename: 'ticket.png',
            path: qrCode,
            cid: 'qrcode'
        }]

        await sendEmail({
            email,
            subject: `Copy of Your Ticket for ${config.show.name}`,
            message,
            attachments
        });

        res.json({ msg: 'Email resent successfully' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
