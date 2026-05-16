# Editindong — Jasa Edit Alight Motion

Landing page + notifikasi order otomatis ke bot Telegram.

---

## Cara setup (ikutin urutan ini ya!)

### 1. Install Node.js
Download di https://nodejs.org → pilih versi LTS → install.

### 2. Buat Bot Telegram
1. Buka Telegram, cari **@BotFather**
2. Ketik `/newbot`
3. Ikutin instruksinya → kasih nama & username bot
4. Copy **token** yang dikasih (bentuknya: `123456:ABCdef...`)

### 3. Dapat Chat ID channel/group kamu
1. Buat channel atau group Telegram buat notif order
2. Tambah bot kamu sebagai **admin** di channel/group itu
3. Tambah juga **@userinfobot** ke channel, ketik sembarang pesan
4. @userinfobot akan balas dengan info termasuk **Chat ID** (biasanya negatif, contoh: `-1001234567890`)

### 4. Isi file `.env`
Buka file `.env`, isi:
```
BOT_TOKEN=token_dari_botfather_kamu
CHAT_ID=chat_id_channel_kamu
```

### 5. Install dependencies
Buka terminal/CMD di folder `editindong`, jalankan:
```bash
npm install
```

### 6. Jalankan server
```bash
npm start
```

Buka browser → http://localhost:3000

---

## Struktur folder
```
editindong/
├── public/
│   └── index.html      ← landing page
├── uploads/            ← foto sementara (auto-hapus setelah dikirim)
├── server.js           ← backend Express + Telegram bot
├── .env                ← config token & chat id (JANGAN dishare!)
├── package.json
└── README.md
```

---

## Yang dikirim ke Telegram
Setiap ada order masuk, bot otomatis kirim:
- Pesan teks berisi nama, WA, jumlah foto, link preset, catatan, waktu order
- Semua foto yang diupload customer (satu per satu)

Setelah itu tinggal WA customer, edit, kirim, minta bayar. 🔥
