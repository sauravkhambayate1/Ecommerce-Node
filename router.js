const express = require('express');
const router = express.Router();
let users = [
    { id: 1, name: "Saurav" },
    { id: 2, name: "AAyush" }
]

router.get('/home/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const user = users.find(u => u.id === id);
    res.json(user);
})

module.exports = router;    