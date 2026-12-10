# Express.js + MongoDB Portfolio Backend API — სრული CRUD ოპერაციები

პორტფოლიოს ბექენდ სერვერი შექმნილია **Node.js**, **Express.js** და **MongoDB (Mongoose)** ტექნოლოგიებით.  
პროექტში რეალიზებულია სრული **CRUD** (Create, Read, Update, Delete) ოპერაციები მონაცემთა ბაზაზე (`Portfolio`) დაფუძნებული 3 ქოლექშენისთვის: **Users**, **Projects**, **Auth**.

---

## 🚀 ტექნოლოგიური სტეკი

*   **Node.js** — სერვერული JavaScript გარემო
*   **Express.js (v5)** — ვებ ფრეიმვორკი REST API-სთვის
*   **MongoDB & Mongoose (v9)** — NoSQL მონაცემთა ბაზა და ODM სქემები/ვალიდაცია
*   **CORS** — Cross-Origin Resource Sharing მხარდაჭერა
*   **Dotenv** — გარემოს ცვლადების (`PORT`, `MONGO_URI`) მართვა
*   **Nodemon** — დეველოპმენტ რეჟიმში ავტომატური გადატვირთვა

---

## 📦 ინსტალაცია და გაშვება

```bash
# 1. დამოკიდებულებების ინსტალაცია
npm install

# 2. შექმენით .env ფაილი (.env.example-ის მიხედვით) და მიუთითეთ თქვენი MongoDB Atlas URI:
# PORT=5000
# MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxxx.mongodb.net/?retryWrites=true&w=majority

# 3. საწყისი მონაცემების ჩაწერა MongoDB-ში (Users, Projects, Auth):
npm run seed

# 4. სერვერის გაშვება (პორტი 5000)
npm start

# ან დეველოპმენტ რეჟიმში (nodemon):
npm run dev
```

---

## 📡 სრული CRUD ენდფოინთების დოკუმენტაცია (MongoDB `Portfolio`)

ყველა მეთოდი მუშაობს როგორც `/api/...` პრეფიქსით, ისე პირდაპირ (მაგ. `/users` და `/api/users`), ხოლო კონკრეტული ჩანაწერის წაკითხვა/განახლება/წაშლა ხდება MongoDB-ს `_id`-ით.

### 1. 👤 Users (მომხმარებლები — ქოლექშენი `Users`)

| ოპერაცია | მეთოდი | მისამართი | აღწერა | პასუხის კოდი |
| :--- | :---: | :--- | :--- | :---: |
| **Read (ყველა)** | `GET` | `/api/users` | ყველა მომხმარებელი ბაზიდან (`?position=Developer`, `?name=საბა`) | `200 OK` |
| **Read (ერთი)** | `GET` | `/api/users/:id` | კონკრეტული მომხმარებელი MongoDB `_id`-ით | `200 OK` / `404` |
| **Read (მთავარი)** | `GET` | `/api/user` | პირველი მომხმარებლის მონაცემები ბაზიდან | `200 OK` / `404` |
| **Create** | `POST` | `/api/users` | ახალი მომხმარებლის შენახვა MongoDB-ში (`firstName`, `lastName`, `age`, `position`) | `201 Created` / `400` |
| **Update (სრული)** | `PUT` | `/api/users/:id` | მომხმარებლის სრული განახლება ბაზაში | `200 OK` / `400` / `404` |
| **Update (ნაწილობრივი)** | `PATCH` | `/api/users/:id` | მომხმარებლის ნაწილობრივი განახლება | `200 OK` / `400` / `404` |
| **Delete** | `DELETE` | `/api/users/:id` | მომხმარებლის წაშლა ბაზიდან | `200 OK` / `400` / `404` |

---

### 2. 📂 Projects (პროექტები — ქოლექშენი `Projects`)

| ოპერაცია | მეთოდი | მისამართი | აღწერა | პასუხის კოდი |
| :--- | :---: | :--- | :--- | :---: |
| **Read (ყველა)** | `GET` | `/api/projects` | პროექტების მასივი ბაზიდან (`?category=frontend`, `?search=react`) | `200 OK` |
| **Read (ერთი)** | `GET` | `/api/projects/:id` | კონკრეტული პროექტი MongoDB `_id`-ით | `200 OK` / `404` |
| **Create** | `POST` | `/api/projects` | ახალი პროექტის შენახვა MongoDB-ში | `201 Created` / `400` |
| **Update (სრული)** | `PUT` | `/api/projects/:id` | პროექტის სრული განახლება ბაზაში | `200 OK` / `400` / `404` |
| **Update (ნაწილობრივი)** | `PATCH` | `/api/projects/:id` | პროექტის ნაწილობრივი განახლება | `200 OK` / `400` / `404` |
| **Delete** | `DELETE` | `/api/projects/:id` | პროექტის წაშლა ბაზიდან | `200 OK` / `400` / `404` |

---

### 3. 🔐 Auth (ავტორიზაცია — ქოლექშენი `Auth`)

| ოპერაცია | მეთოდი | მისამართი | აღწერა | პასუხის კოდი |
| :--- | :---: | :--- | :--- | :---: |
| **Read (ყველა)** | `GET` | `/api/auth` | ყველა Auth ჩანაწერი ბაზიდან (`?email=...`, `?role=admin`) | `200 OK` |
| **Read (ერთი)** | `GET` | `/api/auth/:id` | კონკრეტული Auth ჩანაწერი MongoDB `_id`-ით | `200 OK` / `404` |
| **Create** | `POST` | `/api/auth` | ახალი Auth ჩანაწერის შენახვა (`email`, `password`) | `201 Created` / `400` |
| **Register** | `POST` | `/api/auth/register` | ახალი ანგარიშის რეგისტრაცია | `201 Created` / `400` |
| **Login** | `POST` | `/api/auth/login` | ავტორიზაცია ელ-ფოსტით და პაროლით | `200 OK` / `401` |
| **Update (სრული)** | `PUT` | `/api/auth/:id` | Auth ჩანაწერის სრული განახლება ბაზაში | `200 OK` / `400` / `404` |
| **Update (ნაწილობრივი)** | `PATCH` | `/api/auth/:id` | Auth ჩანაწერის ნაწილობრივი განახლება | `200 OK` / `400` / `404` |
| **Delete** | `DELETE` | `/api/auth/:id` | Auth ჩანაწერის წაშლა ბაზიდან | `200 OK` / `400` / `404` |

---

## 🛠️ პროექტის სტრუქტურა

```text
portfolio-backend/
├── data/                  # საწყისი სატესტო მონაცემები (seed.js-თვის)
├── models/
│   ├── Auth.js            # Mongoose Auth მოდელი (Auth ქოლექშენი)
│   ├── Project.js         # Mongoose Project მოდელი (Projects ქოლექშენი)
│   └── User.js            # Mongoose User მოდელი (Users ქოლექშენი)
├── routes/
│   └── crudRouter.js      # საერთო Mongoose CRUD როუტერი და შეცდომების დამმუშავებელი
├── .env.example           # გარემოს ცვლადების ნიმუში (MONGO_URI)
├── .gitignore             # Git-ის მიერ იგნორირებული ფაილები (.env, node_modules)
├── package.json           # პროექტის კონფიგურაცია და სკრიპტები
├── README.md              # დოკუმენტაცია
├── seed.js                # ბაზის საწყისი მონაცემებით შევსების სკრიპტი
└── server.js              # Express სერვერი MongoDB კავშირით
```
