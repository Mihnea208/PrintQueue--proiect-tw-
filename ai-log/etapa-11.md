# Stage 10: AI log

## Tools
- Gemini

## Conversations
- [https://share.gemini.google/apUgzA8vGOoa] (Docker MariaDB, schema SQL, mysql2 pool, parameterized queries, reusable form & edit page)

## Key requests
### 1. Autentificare JWT și separarea datelor pe utilizatori
- Asked: Implementarea rutelor `/auth/register`, `/auth/login`, `/auth/me` cu `bcryptjs` și `jsonwebtoken`, protejarea rutei `/piese` cu middleware-ul `requireAuth`, aplicarea regulii de proprietate (`req.user.id`) și adăugarea paginilor `LoginPage`, `RegisterPage`, `AuthContext` și `ProtectedRoute` în React.
- Got: Schema actualizată cu doi utilizatori demo cu parole hash-uite, middleware-ul JWT, rutele de autentificare și interfața completă de login/register/logout cu salvarea token-ului în `localStorage`.
- Changed or rejected: Am adaptat rutele, mesajele și datele demo pentru tema PrintQueue (`ana@printqueue.local`, `bogdan@printqueue.local`, piese separate pe utilizator).

## What I learned / what did not work
Am înțeles diferența dintre criptare și hashing (bcrypt cu salt), cum semnează serverul token-urile JWT folosind `JWT_SECRET`, de ce `user_id` trebuie luat exclusiv din token (`req.user.id`) și de ce răspundem cu `404` în loc de `403` când un utilizator încearcă să acceseze resursele altuia.