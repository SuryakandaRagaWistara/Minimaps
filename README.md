Minimaps Project

Clone repository:
git clone https://github.com/SuryakandaRagaWistara/Minimaps.git
cd Minimaps

Struktur folder:
- minimaps  -> frontend
- db        -> backend (json-server)

Cara menjalankan:

1. Jalankan frontend
cd minimaps
npm install
npm run dev

2. Jalankan backend
cd db
json-server --watch database.json --port 3001

Catatan:
- Frontend dan backend harus dijalankan bersamaan.
- Pastikan json-server sudah terinstall:
  npm install -g json-server
