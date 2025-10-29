# CredAuth Frontend (React + Vite + Tailwind)

Quick start:

```bash
cd frontend
npm install
npm run dev
```

Notes:
- The frontend uses VITE_API_BASE to configure the backend base URL. Example:
  VITE_API_BASE=http://localhost:8000/api npm run dev
- Endpoints used in pages are placeholders:
  - /auth/government/login/
  - /auth/business/login/
  - /auth/institution/login/
  - /auth/owner/request-otp/
  - /auth/owner/verify-otp/
  Update these to match your Django backend routes.
- For cross-origin requests, add and configure `django-cors-headers` on the backend.
- For cookie-based sessions, keep withCredentials: true and configure CSRF/Session handling on the backend. For token auth, adapt API wrapper and storage.