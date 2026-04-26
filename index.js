const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors'); 
const app = express();
const http = require('http');
const server = http.createServer(app);

// landing page - checking if nagana server
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Server Status</title>
            <style>
                body {
                    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                    margin: 0;
                    background-color: #f4f7f6;
                }
                .status-card {
                    background: white;
                    padding: 2rem;
                    border-radius: 8px;
                    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
                    text-align: center;
                }
                .indicator {
                    color: #28a745;
                    font-weight: bold;
                }
            </style>
        </head>
        <body>
            <div class="status-card">
                <h1>System Status</h1>
                <p>Current State: <span class="indicator">● Server is running</span></p>
            </div>
        </body>
        </html>
    `);
});

// connection to MongoDB
mongoose.connect('mongodb://euwi:saythename17@ac-vezosfi-shard-00-00.bdvuc8o.mongodb.net:27017,ac-vezosfi-shard-00-01.bdvuc8o.mongodb.net:27017,ac-vezosfi-shard-00-02.bdvuc8o.mongodb.net:27017/?ssl=true&replicaSet=atlas-cqy8pj-shard-0&authSource=admin&appName=lab3')
    .then(() => console.log('✅ Connected to MongoDB successfully!'))
    .catch((err) => console.error('❌ MongoDB connection error:', err));

//Middleware - para mabasa ng lahat
app.use(cors());
app.use(express.json());

//import API folder
const submitTalentForm = require('./API/submit')

//USE API
app.use("/submit", submitTalentForm)

    // start the server
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});