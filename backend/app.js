// backend/app.js
const express = require('express');
const path = require('path');
const app = express();

// ให้ backend เสิร์ฟไฟล์จากโฟลเดอร์ frontend
app.use(express.static(path.join(__dirname, '../frontend')));

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
