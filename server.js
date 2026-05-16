require('dotenv').config();
const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const FormData = require('form-data');
const fetch = (...args) => import('node-fetch').then(({default: f}) => f(...args));

const app = express();
const PORT = 3000;

// ─── CONFIG ───────────────────────────────────────────────────────────────────
const BOT_TOKEN   = process.env.BOT_TOKEN;    // dari .env
const CHAT_ID     = process.env.CHAT_ID;      // dari .env (channel/group id)
// ──────────────────────────────────────────────────────────────────────────────

// Simpan upload di folder uploads/
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const dir = path.join(__dirname, 'uploads');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir);
    cb(null, dir);
  },
  filename: function (req, file, cb) {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e5);
    cb(null, unique + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

app.use(express.static(path.join(__dirname, 'public')));

// ─── ENDPOINT ORDER ───────────────────────────────────────────────────────────
app.post('/order', upload.any(), async (req, res) => {
  try {
    const { nama, wa, jumlah, preset, catatan } = req.body;
    const files = req.files || [];
    const waktu = new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' });

    // Teks notif Telegram
    const msg = [
      '🔔 *ORDER BARU MASUK!*',
      '',
      `👤 *Nama:* ${nama}`,
      `📱 *WhatsApp:* ${wa}`,
      `🖼 *Jumlah foto:* ${jumlah}`,
      `🔗 *Link preset:* ${preset}`,
      `📝 *Catatan:* ${catatan || '-'}`,
      `🕐 *Waktu:* ${waktu}`,
      '',
      '✅ Proses segera & hubungi customer via WA!',
    ].join('\n');

    // Kirim teks dulu
    await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: CHAT_ID, text: msg, parse_mode: 'Markdown' }),
    });

    // Kirim foto-foto satu per satu ke Telegram
    for (const file of files) {
      const form = new FormData();
      form.append('chat_id', CHAT_ID);
      form.append('photo', fs.createReadStream(file.path), file.originalname);
      form.append('caption', `📷 Foto dari ${nama} (${wa})`);
      await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendPhoto`, {
        method: 'POST',
        body: form,
      });
    }

    // Hapus file lokal setelah dikirim
    for (const file of files) {
      fs.unlink(file.path, () => {});
    }

    console.log(`[${waktu}] Order baru: ${nama} | ${wa} | ${jumlah}`);
    res.json({ ok: true });

  } catch (err) {
    console.error('Error:', err.message);
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`\n🚀 Editindong server jalan di http://localhost:${PORT}`);
  console.log(`📦 BOT_TOKEN: ${process.env.BOT_TOKEN ? '✅ terset' : '❌ belum diisi di .env'}`);
  console.log(`📣 CHAT_ID  : ${process.env.CHAT_ID   ? '✅ terset' : '❌ belum diisi di .env'}\n`);
});
