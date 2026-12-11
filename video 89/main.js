import express from 'express';

const app = express();
const port = 3000;

// Middleware to parse incoming JSON requests
app.use(express.json());

// Basic GET route
app.get('/', (req, res) => {
    res.send('Hello World3439849!');
});

// Start the server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
