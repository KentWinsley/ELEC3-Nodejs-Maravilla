# N5 – Students API
Start: `npm install` then `npm start` (port 8001).

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get one student |
| POST | `/api/students` | Add a student; JSON body: `{"name":"Ken Ken","course":"BSIT"}` |
| PUT | `/api/students/:id` | Update name and/or course |
| DELETE | `/api/students/:id` | Delete a student |
