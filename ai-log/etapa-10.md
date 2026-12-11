# Stage 10: AI log

## Tools
- Gemini

## Conversations
- [https://share.gemini.google/apUgzA8vGOoa] (Docker MariaDB, schema SQL, mysql2 pool, parameterized queries, reusable form & edit page)

## Key requests
### 1. Migrarea pe MariaDB în Docker și CRUD complet
- Asked: Configurarea `docker-compose.yml` și `database/schema.sql` pentru PrintQueue (`users`, `proiecte`, `piese`), conectarea backend-ului cu `mysql2` + `dotenv`, interogări parametrizate cu `LEFT JOIN` și actualizarea frontend-ului cu editare din pagina de detaliu.
- Got: Fișierele de configurare Docker/SQL, rutele Express rescrise pe pool-ul MariaDB, ruta `/proiecte`, formularul refolosibil `PiesaForm.jsx` și pagina `PiesaDetaliuPage.jsx` cu mod de editare și ștergere.
- Changed or rejected: Am schimbat portul bazei de date din `3306` în `3307` în fișierele `.env` din cauza unui conflict local de port (`port is already allocated`) și am corectat numele folderului `database/` pentru a rula automat `schema.sql`.

## What I learned / what did not work
Am înțeles cum funcționează volumele Docker pentru persistență (`docker compose down -v` pentru resetare), de ce interogările parametrizate (`?`) previn SQL injection, cum se folosește `LEFT JOIN` pentru a aduce numele proiectului și cum se refolosește același formular React pentru adăugare și editare.