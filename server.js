    const express = require('express');
    const http = require('http');
    const { Server } = require('socket.io');

    const app = express();
    const server = http.createServer(app);
    const io = new Server(server);

    // This serves all files in your 'public' folder
    app.use(express.static('public'));

    io.on('connection', (socket) => {
        console.log('User connected: ' + socket.id);
        
        socket.on('mouse', (data) => {
            // Send the data to everyone else
            socket.broadcast.emit('mouse', data);
        });
    });

    const PORT = 56158;
    server.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });