const express = require('express');
const router = express.Router();
const middleware = require('../middleware');
const querymodel = require('../models/contactmodel');

// ADD QUERY / PROBLEM
router.post('/addquery', middleware, async (req, res) => {
    try {
        const { userid, username, clgid, problem } = req.body;

        if (!userid || !username || !clgid || !problem) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const newquery = new querymodel({
            userid,
            username,
            clgid,
            problem
        });

        await newquery.save();
        res.json({ message: 'Query submitted successfully', data: newquery });

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Server error adding query' });
    }
});

// GET ALL QUERIES (Protected)
router.get('/getquery', middleware, async (req, res) => {
    try {
        const allqueries = await querymodel.find();
        res.json(allqueries);
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Server error fetching queries' });
    }
});

// DELETE QUERY
router.delete('/deletequery/:id', middleware, async (req, res) => {
    try {
        const deletedquery = await querymodel.findByIdAndDelete(req.params.id);
        
        if (!deletedquery) {
            return res.status(404).json({ error: 'Query not found' });
        }

        const remaining = await querymodel.find();
        res.json({ message: 'Query deleted successfully', update: remaining });

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Server error deleting query' });
    }
});

module.exports = router;