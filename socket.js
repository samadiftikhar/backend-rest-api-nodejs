const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');

let io;

exports.init = server => {
    io = new Server(server, { cors: { origin: '*' } });

    // Posts need a login over REST, so live updates need one too.
    io.use((socket, next) => {
        try {
            jwt.verify(socket.handshake.auth.token, process.env.JWT_SECRET);
            next();
        } catch (err) {
            next(new Error('Not authenticated.'));
        }
    });

    return io;
};

exports.emitPosts = payload => {
    if (io) {
        io.emit('posts', payload);
    }
};
