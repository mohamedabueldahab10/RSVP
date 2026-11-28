const express = require('express');
const app = express();
const port = 3000

app.get('/', (req, res) => {
    res.send('hello bahboh!')
    console.log(req, 'Home Page')
})

app.get('/about', (req, res) => {
    res.send('About Page')
    console.log(req, 'About Page')
})

app.get('/contact', (req, res) => {
    res.send('Contact Page')
    console.log(req, 'Contact Page')
})

app.listen(port, () => {
    console.log(`ABOHA RSVP is running on port ${port}`)
})