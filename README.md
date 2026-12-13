# Express.js + MongoDB Portfolio Backend API — JWT Auth & CRUD

პორტფოლიოს ბექენდ სერვერი შექმნილია **Node.js**, **Express.js**, **MongoDB (Mongoose)** და **JWT + Bcrypt** ტექნოლოგიებით.  
პროექტში რეალიზებულია რეგისტრაცია (`register`), ავტორიზაცია (`login`), JWT ტოკენით დაცული როუტები და სრული **CRUD** ოპერაციები (`Users`, `Projects`, `Auth`).

---

## 🚀 ტექნოლოგიური სტეკი

*   **Node.js** & **Express.js (v5)** — REST API სერვერი
*   **MongoDB & Mongoose (v9)** — NoSQL მონაცემთა ბაზა (`Portfolio`: `Auth`, `Users`, `Projects`)
*   **JSON Web Token (`jsonwebtoken`)** — JWT ტოკენების გენერაცია და ვალიდაცია
*   **Bcryptjs (`bcryptjs`)** — პაროლების უსაფრთხო ჰეშირება
*   **CORS** — Cross-Origin Resource Sharing მხარდაჭერა ფრონტენდისთვის
*   **Dotenv** — გარემოს ცვლადების (`PORT`, `MONGO_URI`, `JWT_SECRET`) მართვა

---

## 📦 ინსტალაცია და გაშვება

```bash
# 1. დამოკიდებულებების ინსტალაცია
npm install

# 2. შექმენით .env ფაილი (.env.example-ის მიხედვით):
# PORT=5000
# MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxxx.mongodb.net/?retryWrites=true&w=majority
# JWT_SECRET=your_super_secret_jwt_key

# 3. საწყისი მონაცემების ჩაწერა MongoDB-ში (Users, Projects, Auth ჰეშირებული პაროლებით):
npm run seed

# 4. სერვერის გაშვება (პორტი 5000)
npm start
```

---

## 🔐 რეგისტრაცია, ავტორიზაცია და JWT ვალიდაცია

### 1. Auth ენდფოინთები:
*   `POST /api/auth/register` — ახალი ანგარიშის რეგისტრაცია (`email`, `password`, არასავალდებულო `username`), აჰეშირებს პაროლს და აბრუნებს **JWT ტოკენს** (`201 Created`).
*   `POST /api/auth/login` — არსებული ანგარიშით შესვლა (`email`, `password`), ამოწმებს პაროლს `bcrypt.compare`-ით და აბრუნებს **JWT ტოკენს** (`200 OK`).
*   `GET /api/auth/me` *(დაცულია JWT-ით)* — აბრუნებს ავტორიზებული მომხმარებლის მონაცემებს.

### 2. JWT-ით დაცული რესურსები (`Authorization: Bearer <token>`):
ყველა მეთოდი ქვემოთ მოცემულ რესურსებზე დაცულია [auth.js](middleware/auth.js) middleware-ით. ტოკენის გარეშე ან არასწორი ტოკენით სერვერი აბრუნებს **`401 Unauthorized`**:
*   **Users:** `GET`, `GET /:id`, `POST`, `PUT /:id`, `PATCH /:id`, `DELETE /:id` -> `/api/users`
*   **Projects:** `GET`, `GET /:id`, `POST`, `PUT /:id`, `PATCH /:id`, `DELETE /:id` -> `/api/projects`
*   **Auth CRUD:** `GET`, `GET /:id`, `POST`, `PUT /:id`, `PATCH /:id`, `DELETE /:id` -> `/api/auth`

---

## 🛠️ პროექტის სტრუქტურა

```text
portfolio-backend/
├── data/                  # საწყისი სატესტო მონაცემები (seed.js-თვის)
├── middleware/
│   └── auth.js            # JWT ტოკენის შემოწმების Middleware (Authorization: Bearer)
├── models/
│   ├── Auth.js            # Mongoose Auth მოდელი (Auth ქოლექშენი)
│   ├── Project.js         # Mongoose Project მოდელი (Projects ქოლექშენი)
│   └── User.js            # Mongoose User მოდელი (Users ქოლექშენი)
├── routes/
│   └── crudRouter.js      # საერთო Mongoose CRUD როუტერი Middleware მხარდაჭერით
├── .env.example           # გარემოს ცვლადების ნიმუში (MONGO_URI, JWT_SECRET)
├── .gitignore             # Git-ის მიერ იგნორირებული ფაილები (.env, node_modules)
├── package.json           # პროექტის კონფიგურაცია და სკრიპტები
├── README.md              # დოკუმენტაცია
├── seed.js                # ბაზის საწყისი მონაცემებით შევსების სკრიპტი
└── server.js              # Express სერვერი JWT დაცვითა და CORS-ით
```
