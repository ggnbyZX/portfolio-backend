# Express.js + MongoDB Portfolio Backend API — სრული CRUD ოპერაციები

პორტფოლიოს ბექენდ სერვერი შექმნილია **Node.js**, **Express.js** და **MongoDB (Mongoose)** ტექნოლოგიებით.  
პროექტში რეალიზებულია სრული **CRUD** (Create, Read, Update, Delete) ოპერაციები მონაცემთა ბაზაზე დაფუძნებული 3 რესურსისთვის: **Users**, **Projects**, **Skills**.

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

# 3. (არასავალდებულო) საწყისი სატესტო მონაცემების ჩაწერა MongoDB-ში:
npm run seed

# 4. სერვერის გაშვება (პორტი 5000)
npm start

# ან დეველოპმენტ რეჟიმში (nodemon):
npm run dev
```

---

## 📡 სრული CRUD ენდფოინთების დოკუმენტაცია (MongoDB)

ყველა მეთოდი მუშაობს როგორც `/api/...` პრეფიქსით, ისე პირდაპირ (მაგ. `/users` და `/api/users`), ხოლო კონკრეტული ჩანაწერის წაკითხვა/განახლება/წაშლა ხდება MongoDB-ს `_id`-ით.

### 1. 👤 Users (მომხმარებლები — ქოლექშენი `users`)

| ოპერაცია | მეთოდი | მისამართი | აღწერა | პასუხის კოდი |
| :--- | :---: | :--- | :--- | :---: |
| **Read (ყველა)** | `GET` | `/api/users` | ყველა მომხმარებელი ბაზიდან (ფილტრი: `?position=Developer`) | `200 OK` |
| **Read (ერთი)** | `GET` | `/api/users/:id` | კონკრეტული მომხმარებელი MongoDB `_id`-ით | `200 OK` / `404` |
| **Read (მთავარი)** | `GET` | `/api/user` | პირველი მომხმარებლის მონაცემები ბაზიდან | `200 OK` / `404` |
| **Create** | `POST` | `/api/users` | ახალი მომხმარებლის შენახვა MongoDB-ში | `201 Created` / `400` |
| **Update (სრული)** | `PUT` | `/api/users/:id` | მომხმარებლის სრული განახლება ბაზაში | `200 OK` / `400` / `404` |
| **Update (ნაწილობრივი)** | `PATCH` | `/api/users/:id` | მომხმარებლის ნაწილობრივი განახლება | `200 OK` / `400` / `404` |
| **Delete** | `DELETE` | `/api/users/:id` | მომხმარებლის წაშლა ბაზიდან | `200 OK` / `400` / `404` |

---

### 2. 📂 Projects (პროექტები — ქოლექშენი `projects`)

| ოპერაცია | მეთოდი | მისამართი | აღწერა | პასუხის კოდი |
| :--- | :---: | :--- | :--- | :---: |
| **Read (ყველა)** | `GET` | `/api/projects` | პროექტების მასივი ბაზიდან (`?category=frontend`, `?search=react`) | `200 OK` |
| **Read (ერთი)** | `GET` | `/api/projects/:id` | კონკრეტული პროექტი MongoDB `_id`-ით | `200 OK` / `404` |
| **Create** | `POST` | `/api/projects` | ახალი პროექტის შენახვა MongoDB-ში | `201 Created` / `400` |
| **Update (სრული)** | `PUT` | `/api/projects/:id` | პროექტის სრული განახლება ბაზაში | `200 OK` / `400` / `404` |
| **Update (ნაწილობრივი)** | `PATCH` | `/api/projects/:id` | პროექტის ნაწილობრივი განახლება | `200 OK` / `400` / `404` |
| **Delete** | `DELETE` | `/api/projects/:id` | პროექტის წაშლა ბაზიდან | `200 OK` / `400` / `404` |

---

### 3. ⚡ Skills (უნარები — ქოლექშენი `skills`)

| ოპერაცია | მეთოდი | მისამართი | აღწერა | პასუხის კოდი |
| :--- | :---: | :--- | :--- | :---: |
| **Read (ყველა)** | `GET` | `/api/skills` | უნარების მასივი ბაზიდან (`?category=frontend`, `?level=Advanced`) | `200 OK` |
| **Read (ერთი)** | `GET` | `/api/skills/:id` | კონკრეტული უნარი MongoDB `_id`-ით | `200 OK` / `404` |
| **Create** | `POST` | `/api/skills` | ახალი უნარის შენახვა MongoDB-ში | `201 Created` / `400` |
| **Update (სრული)** | `PUT` | `/api/skills/:id` | უნარის სრული განახლება ბაზაში | `200 OK` / `400` / `404` |
| **Update (ნაწილობრივი)** | `PATCH` | `/api/skills/:id` | უნარის ნაწილობრივი განახლება | `200 OK` / `400` / `404` |
| **Delete** | `DELETE` | `/api/skills/:id` | უნარის წაშლა ბაზიდან | `200 OK` / `400` / `404` |

---

## 🛠️ პროექტის სტრუქტურა

```text
portfolio-backend/
├── data/                  # საწყისი სატესტო მონაცემები (seed.js-თვის)
├── models/
│   ├── User.js            # Mongoose User მოდელი (users)
│   ├── Project.js         # Mongoose Project მოდელი (projects)
│   └── Skill.js           # Mongoose Skill მოდელი (skills)
├── routes/
│   └── crudRouter.js      # საერთო Mongoose CRUD როუტერი და შეცდომების დამმუშავებელი
├── .env.example           # გარემოს ცვლადების ნიმუში (MONGO_URI)
├── .gitignore             # Git-ის მიერ იგნორირებული ფაილები (.env, node_modules)
├── package.json           # პროექტის კონფიგურაცია და სკრიპტები
├── README.md              # დოკუმენტაცია
├── seed.js                # ბაზის საწყისი მონაცემებით შევსების სკრიპტი
└── server.js              # Express სერვერი MongoDB კავშირით
```
