# Job Portal - Setup Guide (Step by Step)

Poora code ready hai — MySQL install karne ki zaroorat nahi. Database ke liye **Supabase**
(free cloud PostgreSQL) use kar rahe hain. Bas neeche diye commands terminal mein run
karo — koi file khud banani ya type karni nahi padegi.

## Zaroorat (Prerequisites)
Sirf yeh chahiye:
1. **Node.js** (v18+) — check karo: `node -v`
2. Free **Supabase account** — https://supabase.com (GitHub/Google se sign up ho jata hai)

---

## STEP 1: Supabase project banao
1. https://supabase.com pe jao → "New Project"
2. Naam do (e.g. `job-portal`), ek database password set karo (yeh yaad rakho), region
   choose karo → "Create new project" (1-2 min lagega ban ne mein)
3. Project ban jaye to left sidebar mein **SQL Editor** pe click karo
4. Is repo ki `server/schema.sql` file kholo, poora content copy karo, SQL Editor mein
   paste karo, aur **Run** dabao — isse 4 tables ban jayengi (admin, jobs, applications,
   notifications)
5. Ab left sidebar mein **Project Settings → Database → Connection string** pe jao, tab
   **"URI"** choose karo (agar "Connection pooling" ka option dikhe to wo copy karo, port
   `6543` wala — free tier ke liye better hai). Yeh string copy kar lo, agle step mein
   chahiye hoga. Ismein jahan `[YOUR-PASSWORD]` likha hai, wahan apna project password
   daal dena.

---

## STEP 2: Project folder extract karo
Zip file ko kisi folder mein extract karo (e.g. Desktop pe), phir terminal usi folder
mein kholo.

```
cd job-portal
```

---

## STEP 3: Backend setup

```
cd server
npm install
```

Ab `.env` file banao (`.env.example` ki copy):

```
cp .env.example .env
```

`.env` file ko notepad/VS Code mein kholo aur apni values daalo:
- `DATABASE_URL` = Supabase se copy ki hui connection string (Step 1 mein)
- `JWT_SECRET` = koi bhi random lambi string (e.g. `myjobportal2026secret`)
- `EMAIL_USER` / `EMAIL_PASS` = apna Gmail + App Password (email notification ke liye —
  agar abhi nahi chahiye to yeh dono blank chhod do, baaki sab kaam karega)

Ab admin account create karo (yeh sirf ek dafa chalana hai):

```
npm run seed
```

Terminal pe email/password print hoga:
```
Email: admin@jobportal.com
Password: Admin@123
```

(Agar yahan connection error aaye to `.env` ka `DATABASE_URL` dobara check karo — password
sahi hai ya nahi, aur string ke aakhir mein extra space/quote to nahi aa gaya.)

Ab backend server start karo:

```
npm run dev
```

Agar sab theek hai to yeh dikhega: `Server running on http://localhost:5000`

**Is terminal ko band mat karo — isse chalta rehne do.**

---

## STEP 4: Frontend setup (naya terminal tab kholo)

```
cd job-portal/client
npm install
cp .env.example .env
npm run dev
```

Terminal mein link milega, usually: `http://localhost:5173`

Browser mein yeh link kholo — website chal jayegi!

---

## STEP 5: Test karo

1. Browser mein `http://localhost:5173/admin/login` kholo
2. Login karo: `admin@jobportal.com` / `Admin@123`
3. Dashboard → "Create Job" pe click kar ke ek job daalo
4. Ab `http://localhost:5173/jobs` pe jao — wahi job dikhegi
5. Job pe click karo → "Apply Now" → form fill karo → resume (PDF) upload karo → Submit
6. Wapas admin panel → Applications mein wo application dikhegi → Accept/Reject karo

Bas! Poora system chal raha hai.

---

## Folder Structure
```
job-portal/
├── server/          → Backend (Node + Express + Supabase/PostgreSQL)
│   ├── config/       → db.js (Postgres connection pool)
│   ├── controllers/  → business logic
│   ├── routes/       → API endpoints
│   ├── middleware/   → auth check, file upload
│   ├── utils/        → email service
│   ├── uploads/       → uploaded resumes stored here (still on your local disk)
│   ├── schema.sql     → run this in Supabase's SQL Editor
│   ├── seed.js        → creates first admin
│   └── server.js      → entry point
│
└── client/          → Frontend (React + Vite + Tailwind)
    └── src/
        ├── pages/        → Home, Jobs, JobDetails, ApplyJob, About, Contact
        ├── pages/admin/  → Login, Dashboard, Jobs, CreateJob, EditJob, Applications
        ├── components/   → Navbar, Footer, AdminSidebar, JobForm
        ├── context/      → AuthContext (admin login state)
        └── services/     → api.js (axios)
```

## Agla kadam (Day 2 ke liye)
Sab kuch kaam kar raha hai. Agar time bache to yeh add kar sakte ho:
- Job list mein "load more" ki jagah proper pagination UI
- Resume upload progress bar
- Admin password change page
- Deploy: backend → Render/Railway, frontend → Vercel/Netlify, DB → PlanetScale/Railway MySQL

**Koi error aaye to error message copy kar ke poochh lena — theek kar dunga.**
