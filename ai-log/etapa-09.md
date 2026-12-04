# Stage 9: AI log

## Tools
- Gemini

## Conversations
- [https://share.gemini.google/apUgzA8vGOoa] (Express backend, REST routes, validation, CORS)

## Key requests
### 1. Crearea backend-ului Express și conectarea cu frontend-ul
- Asked: Implementarea serverului Node.js + Express pentru entitatea `piese`, cu validare pe server, CORS, rute REST complete și eliminarea `json-server`.
- Got: Structura `backend/` (`app.js`, `server.js`, `validation.js`, `routes/piese.js`), configurația `package.json` cu `"type": "module"`, actualizarea `frontend/src/api.js` pentru citirea mesajelor `{ error }` și pașii de eliminare a `json-server`.
- Changed or rejected: Am corectat un bug în `frontend/src/api.js` unde lipsea `return`-ul din funcția `request`, ceea ce făcea ca lista de piese să fie `undefined`.

## What I learned / what did not work
Am înțeles cum funcționează middleware-urile în Express (`cors`, `express.json`), de ce validarea pe server este obligatorie independent de formular, cum se separă `app.js` de `server.js` și cum rezolvă CORS blocarea cererilor între porturile 5173 și 3001.