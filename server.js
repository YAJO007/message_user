// server.js
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// ตั้งค่า EJS เป็น view engine
app.set('view engine', 'ejs');
app.set('views', './views');

// ให้ express เสิร์ฟไฟล์ในโฟลเดอร์ public
app.use(express.static('public'));

// เสิร์ฟหน้าแรก
app.get('/', (req, res) => {
  res.render('index');
});

io.on('connection', (socket) => {
  console.log('มีคนเข้ารวมแชทแล้วฮ้าฟฟฟ');

  // รับข้อความจาก client
  socket.on('chat message', (msg) => {
    // ส่งข้อความให้ทุกคนที่ต่ออยู่
    io.emit('chat message', msg);
  });

  socket.on('disconnect', () => {
    console.log('มีคนออกจากแชทฮ้าฟฟฟ');
  });
});


const PORT = 8888;
server.listen(PORT, () => {
  console.log(`Server started: http://localhost:${PORT}`);
});
