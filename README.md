# Shree Shenthoor Digital Studio — Full Stack Project

Stack: **React + Bootstrap** (frontend) | **Node.js + Express** (backend) | **MongoDB** (database)

## What's in this version

- 🎨 **Rich, professional UI redesign** — ink + brass-gold + temple-maroon palette, Fraunces/Work Sans
  typography, a signature photo-album "corner frame" motif on every card, redesigned hero, navbar,
  footer, dashboard, login/register split panels.
- ✉️ **Email notifications** — customer gets an email the moment admin Confirms/Cancels/Completes
  their booking (and a "we received it" email right when they submit). Admin gets an email alert
  for every new booking and every new feedback message.
- ⭐ **Reviews (public)** — anyone can read them, like a Google Business listing (average rating,
  star breakdown, individual reviews). Only logged-in users can write one (one review per account;
  posting again updates it). Admin can remove inappropriate ones.
- 💬 **Feedback (private)** — logged-in users can send feedback that **only admin** can read, from
  a dedicated "Feedback Inbox" tab in the admin dashboard. Not shown publicly anywhere.
- Everything from before still works: booking system, gallery management, user/role management,
  JWT auth, 2 seeded admin accounts.

---

## 1. Folder Structure

```
shree-shenthoor-digital/
├── backend/      → Node.js + Express + MongoDB API
└── frontend/     → React + Bootstrap website
```

---

## 2. Prerequisites (Install panna vendiyathu)

1. **Node.js** (v18 or above) → https://nodejs.org (LTS version download pannunga)
   - Terminal-la check pannunga: `node -v` and `npm -v`
2. **MongoDB** — local install (https://www.mongodb.com/try/download/community) OR free cloud
   option **MongoDB Atlas** (https://www.mongodb.com/cloud/atlas) — easier, no install needed.
3. **Code editor**: VS Code (recommended) → https://code.visualstudio.com
4. **(Optional but recommended) Gmail account** for sending emails — see Section 5 below.

---

## 3. Backend Setup

```bash
cd shree-shenthoor-digital/backend
cp .env.example .env
# Windows CMD: copy .env.example .env

npm install

# MongoDB run aaganum first (local "mongod" or Atlas — connection string already
# set in .env.example, change MONGO_URI if using Atlas)

npm run seed:admin     # creates 2 admin accounts (one-time)
npm run dev            # http://localhost:5000
```

**Default admin logins** (change in `.env` before seeding if you want different ones):
- Admin 1 → `admin@shreeshenthoor.com` / `Admin@123`
- Admin 2 → `admin2@shreeshenthoor.com` / `Admin@123`

---

## 4. Frontend Setup

Vera terminal/CMD window-la:

```bash
cd shree-shenthoor-digital/frontend
cp .env.example .env
npm install
npm start               # http://localhost:3000
```

---

## 5. Email Setup (booking accept/reject mail, feedback alerts)

Idhu **optional** — email config pannama vechiyum site full ah work aagum (emails skip aagi backend
console-la log aagum mattum). Ana real email anuppanum na, Gmail "App Password" use pannunga (2
minutes work):

1. Gmail account-ku pogo → https://myaccount.google.com/security
2. **"2-Step Verification"** ON pannunga (already on illana)
3. Andha page-leye thedi "App Passwords" thedunga (illana direct link: https://myaccount.google.com/apppasswords)
4. App name edhavadhu kudunga (e.g. "Shree Shenthoor Studio"), **Create** click pannunga
5. 16-character password varum (e.g. `abcd efgh ijkl mnop`) — idha copy pannunga (spaces remove pannunga)
6. `backend/.env` file open pannunga, idha fill pannunga:

```
EMAIL_SERVICE=gmail
EMAIL_USER=youraddress@gmail.com
EMAIL_PASS=abcdefghijklmnop        # the 16-char App Password, NO spaces
EMAIL_FROM_NAME=Shree Shenthoor Digital Studio
ADMIN_NOTIFY_EMAIL=youraddress@gmail.com   # where "new booking" alerts go
```

7. Backend restart pannunga (`npm run dev`). Ipo:
   - Customer booking podra podhu → "we received it" email varum
   - Admin status maathura podhu (Confirm/Cancel/Complete) → customer-ku email varum
   - New booking / new feedback varra podhu → `ADMIN_NOTIFY_EMAIL`-ku alert varum

**Note:** unga normal Gmail password use pannadheenga — Google adha block pannidum. App Password
mattum thaan work aagum.

---

## 6. Full Run Flow (Summary)

1. MongoDB run pannunga (local service ya Atlas cloud).
2. Terminal 1 → `backend` → `npm install` (first time) → `npm run seed:admin` (first time) → `npm run dev`
3. Terminal 2 → `frontend` → `npm install` (first time) → `npm start`
4. Browser-la http://localhost:3000 open aagum.
5. **Admin login** → admin@shreeshenthoor.com / Admin@123 → Dashboard-la All Bookings, Manage
   Gallery, Manage Users, Feedback Inbox full access.
6. **New customer** → "Register" panni account create pannalam → booking pannalam, review podalam,
   feedback anuppalam.

---

## 7. Admin vs User Access (Role-based)

| Feature | User | Admin |
|---|---|---|
| Browse site (Home, Services, Gallery, Reviews, Book Now) | ✅ | ✅ |
| Register / Login | ✅ | ✅ |
| Create a booking (+ email confirmation) | ✅ | ✅ |
| View own bookings | ✅ | ✅ |
| Write / update own review (public) | ✅ | ✅ |
| Send private feedback | ✅ | ✅ |
| View **all** customers' bookings | ❌ | ✅ |
| Update booking status (sends email to customer) | ❌ | ✅ |
| Add / Delete gallery images | ❌ | ✅ |
| Delete inappropriate reviews | ❌ | ✅ |
| Read feedback inbox | ❌ | ✅ |
| View all users & change roles | ❌ | ✅ |

Role check backend-la JWT token la irundhu verify aagudhu (`middleware/auth.js`), so frontend-la
role maathi try panna mudiyathu — DB-la role field thaan authority.

---

## 8. Database (MongoDB) — Collections

- `users` — name, email, hashed password, role (admin/user)
- `bookings` — service, eventDate, status, linked to a user
- `gallery` — title, category, imageUrl
- `reviews` — one per user, rating + comment (public)
- `feedback` — subject + message, linked to a user (admin-only)

MongoDB Compass open pannitu `shreeShenthoorDigital` database-a check pannunga.

---

## 9. Design Notes (for whoever edits the UI later)

- Colors & fonts are all CSS variables at the top of `frontend/src/index.css` — change `--ink`,
  `--gold`, `--maroon` etc. there to re-theme everything at once.
  - Replace placeholder/abstract hero with your own studio photos any time — Gallery images are
  already pulled live from the database (Admin → Manage Gallery), no code change needed.
- The gold "corner frame" on cards (`.frame-card` class) is the site's signature visual element —
  reuse it on any new card-style content to keep things consistent.

---

## 10. Common Problems & Fix

| Problem | Fix |
|---|---|
| `MongoDB connection error` | MongoDB service run aagala. `mongod` run pannunga / Atlas IP whitelist + connection string check pannunga |
| Frontend la "Network Error" | Backend run aagudha nu check pannunga (`http://localhost:5000` browser-la open panni paarunga) |
| Emails varala | `.env` la `EMAIL_USER`/`EMAIL_PASS` set pannirukeengala check pannunga, App Password thaan use pannanum (normal password illa). Backend console-la error message varum, athu paarunga |
| `npm install` la error | Node.js version old ah irukum, latest LTS install pannunga |
| Port already in use (5000 or 3000) | `.env` la `PORT` maathunga (backend) illana already run aagura process-a close pannunga |
| Admin login work aagala | `npm run seed:admin` run pannirukeengala nu check pannunga, `.env` la correct email/password irukka paarunga |
| Review/Feedback page la "login pannunga" mattum varudhu | Andha feature login pannina users-ku mattum dhan — adhuvum intentional |

---

## 11. Next Steps (Optional Enhancements)

- Image upload feature add pannalam (Cloudinary/Multer) — ipo gallery-la image URL mattum paste panna mudiyum
- SMS notification add pannalam (Twilio/MSG91) email-oda
- Payment gateway integrate pannalam (Razorpay) advance booking amount ku
- Production deploy: Backend → Render/Railway, Frontend → Vercel/Netlify, Database → MongoDB Atlas

Edhavadhu doubt irundha kekkalam — Seri! 🎉
