# Student Portfolio Backend

## Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env and set a strong JWT_SECRET
node server.js
```

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register new user |
| POST | `/api/auth/login` | Login and get JWT token |

### User
| Method | Endpoint | Auth Required | Description |
|--------|----------|---------------|-------------|
| GET | `/api/user/me` | Yes | Get current user profile |

### Contact
| Method | Endpoint | Auth Required | Description |
|--------|----------|---------------|-------------|
| POST | `/api/contact` | No | Submit a contact message |
| GET | `/api/contact` | Yes | View all contact messages |

### Health
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Server health check |

## Auth Header
For protected routes, include:
```
Authorization: Bearer <token>
```

## Frontend Files
Place all frontend files (`index.html`, `signup.html`, `portfolio.html`, `*.css`, `*.js`) in the parent directory of `backend/`. The server serves them as static files.

## Project Structure
```
project/
├── index.html
├── signup.html
├── portfolio.html
├── login.css
├── signup.css
├── style.css
├── login.js
├── signup.js
├── portfolio.js
└── backend/
    ├── server.js
    ├── db.js
    ├── package.json
    ├── .env.example
    ├── middleware/
    │   └── auth.js
    └── routes/
        ├── auth.js
        ├── contact.js
        └── user.js
```
