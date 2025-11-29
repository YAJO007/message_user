const socket = io(); // เชื่อมต่อไปหา server

const form = document.getElementById('form');
const input = document.getElementById('input');
const messagesDiv = document.getElementById('messages');

// เวลาเรากดส่งฟอร์ม
form.addEventListener('submit', (e) => {
  e.preventDefault(); // กันไม่ให้รีเฟรชหน้า
  const text = input.value.trim();
  if (!text) return;

  // ส่งข้อความไปให้ server
  socket.emit('chat message', text);
  input.value = '';
});

// เวลา server ส่งข้อความกลับมา
socket.on('chat message', (msg) => {
  const div = document.createElement('div');
  div.textContent = msg;
  messagesDiv.appendChild(div);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
});
