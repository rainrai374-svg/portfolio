import express from 'express';
import { body, validationResult } from 'express-validator';
import Contact from '../models/Contact';
import { sendContactEmail } from '../utils/email';

const router = express.Router();

// Submit contact form
router.post(
  '/',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('message').trim().notEmpty().withMessage('Message is required')
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { name, email, message } = req.body;

      // Save to database
      const contact = new Contact({ name, email, message });
      await contact.save();

      // Send email
      await sendContactEmail(name, email, message);

      res.status(201).json({ message: 'Message sent successfully' });
    } catch (error) {
      console.error('Contact form error:', error);
      res.status(500).json({ message: 'Failed to send message' });
    }
  }
);

export default router;
