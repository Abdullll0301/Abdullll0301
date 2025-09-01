# Backend

This is the Node.js/Express backend for the ticket selling application.

## Getting Started

1.  **Install dependencies:**

    ```bash
    npm install
    ```

2.  **Create a `.env` file:**

    Create a `.env` file in the root of the `backend` directory and add your MongoDB connection string and Stripe secret key:

    ```
    MONGO_URI=your_mongodb_connection_string
    STRIPE_SECRET_KEY=your_stripe_secret_key
    ```

3.  **Run the server:**

    ```bash
    npm start
    ```

    The server will start on port 5000.

## Features

*   **Ticket API:** Endpoints to create and retrieve ticket purchases.
*   **QR Code Generation:** Generates a unique QR code for each ticket.
*   **Email Confirmation:** Sends a confirmation email with the QR code after a purchase.
*   **Stripe Integration (Placeholder):** Includes a placeholder for Stripe payment processing.

## Tech Stack

*   [Node.js](https://nodejs.org/)
*   [Express](https://expressjs.com/)
*   [MongoDB](https://www.mongodb.com/)
*   [Mongoose](https://mongoosejs.com/)
*   [Nodemailer](https://nodemailer.com/)
*   [qrcode](https://www.npmjs.com/package/qrcode)
*   [Stripe](https://stripe.com/)

## Notes on Email Service

The email service is currently configured to use [Ethereal](https://ethereal.email/), which is a fake SMTP service for testing. To use a production email service like SendGrid or AWS SES, you will need to update the `sendEmail` function in `utils/email.js` with your provider's configuration.
