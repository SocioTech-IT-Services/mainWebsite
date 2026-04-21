const express = require('express');
const { PrismaClient } = require('@prisma/client');

const router = express.Router();
const prisma = new PrismaClient();
const DB_READY = true;

router.post('/', async (req, res) => {
    try {
        const { name, email, companyName, interestedIn, message } = req.body;
        
        if (!name || !email || !message) {
            return res.status(400).json({ error: 'Name, email, and message are required' });
        }

        if (!DB_READY) {
            console.warn('DB not connected, faking contact submit');
            return res.status(200).json({ message: 'Message received successfully (Mock)' });
        }

        await prisma.contactMessage.create({
            data: {
                name,
                email,
                companyName,
                interestedIn,
                message
            }
        });

        res.status(200).json({ message: 'Message received successfully' });
    } catch (error) {
        console.error('Contact Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

module.exports = router;
