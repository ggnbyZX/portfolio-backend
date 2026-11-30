# Express.js Portfolio Backend API — სრული CRUD ოპერაციები

პორტფოლიოს ბექენდ სერვერი შექმნილია **Node.js**-ისა და **Express.js**-ის გამოყენებით.  
პროექტში რეალიზებულია სრული **CRUD** (Create, Read, Update, Delete) ოპერაციები სამივე ძირითადი რესურსისთვის: **Users**, **Projects**, **Skills**.

---

## 🚀 ტექნოლოგიური სტეკი

*   **Node.js** — სერვერული JavaScript გარემო
*   **Express.js (v5)** — ვებ ფრეიმვორკი REST API-სთვის
*   **CORS** — Cross-Origin Resource Sharing მხარდაჭერა
*   **Dotenv** — გარემოს ცვლადების (Environment Variables) მართვა
*   **Nodemon** — დეველოპმენტ რეჟიმში ავტომატური გადატვირთვა

---

## 📦 ინსტალაცია და გაშვება

```bash
# 1. დამოკიდებულებების ინსტალაცია
npm install

# 2. სერვერის გაშვება (პორტი 5000)
npm start

# ან დეველოპმენტ რეჟიმში (nodemon):
npm run dev
```

---

## 📡 სრული CRUD ენდფოინთების დოკუმენტაცია

ყველა მეთოდი მუშაობს როგორც `/api/...` პრეფიქსით, ისე პირდაპირ (მაგ. `/users` და `/api/users`).

### 1. 👤 Users (მომხმარებლები)

| ოპერაცია | მეთოდი | მისამართი | აღწერა | პასუხის კოდი |
| :--- | :---: | :--- | :--- | :---: |
| **Read (ყველა)** | `GET` | `/api/users` | მომხმარებლების სიის მიღება (ფილტრი: `?position=Developer`) | `200 OK` |
| **Read (ერთი)** | `GET` | `/api/users/:id` | კონკრეტული მომხმარებლის მიღება ID-ით | `200 OK` / `404` |
| **Read (მთავარი)** | `GET` | `/api/user` | პორტფოლიოს მთავარი დეველოპერის ინფორმაცია | `200 OK` |
| **Create** | `POST` | `/api/users` | ახალი მომხმარებლის დამატება | `201 Created` / `400` |
| **Update (სრული)** | `PUT` | `/api/users/:id` | მომხმარებლის ყველა ველის განახლება | `200 OK` / `404` |
| **Update (ნაწილობრივი)** | `PATCH` | `/api/users/:id` | მომხმარებლის კონკრეტული ველის განახლება | `200 OK` / `404` |
| **Delete** | `DELETE` | `/api/users/:id` | მომხმარებლის წაშლა სიიდან | `200 OK` / `404` |

#### POST / PUT Body მაგალითი:
```json
{
  "name": "ნიკა კვარაცხელია",
  "age": 24,
  "position": "Developer",
  "role": "Frontend Developer",
  "email": "nika@example.com",
  "location": "თბილისი, საქართველო"
}
```

---

### 2. 📂 Projects (პროექტები)

| ოპერაცია | მეთოდი | მისამართი | აღწერა | პასუხის კოდი |
| :--- | :---: | :--- | :--- | :---: |
| **Read (ყველა)** | `GET` | `/api/projects` | პროექტების მასივი (ფილტრი: `?category=frontend` ან `?search=react`) | `200 OK` |
| **Read (ერთი)** | `GET` | `/api/projects/:id` | კონკრეტული პროექტის მიღება ID-ით | `200 OK` / `404` |
| **Create** | `POST` | `/api/projects` | ახალი პროექტის დამატება | `201 Created` / `400` |
| **Update (სრული)** | `PUT` | `/api/projects/:id` | პროექტის ყველა მონაცემის განახლება | `200 OK` / `404` |
| **Update (ნაწილობრივი)** | `PATCH` | `/api/projects/:id` | პროექტის ნაწილობრივი განახლება | `200 OK` / `404` |
| **Delete** | `DELETE` | `/api/projects/:id` | პროექტის წაშლა სიიდან | `200 OK` / `404` |

#### POST / PUT Body მაგალითი:
```json
{
  "title": "E-Commerce ვებსაიტი",
  "description": "ონლაინ მაღაზია React-სა და Express-ზე",
  "category": "fullstack",
  "technologies": "React, Node.js, Express, MongoDB",
  "githubUrl": "https://github.com/ggnbyZX/ecommerce"
}
```

---

### 3. ⚡ Skills (უნარები)

| ოპერაცია | მეთოდი | მისამართი | აღწერა | პასუხის კოდი |
| :--- | :---: | :--- | :--- | :---: |
| **Read (ყველა)** | `GET` | `/api/skills` | უნარების მასივი (ფილტრი: `?category=frontend` ან `?level=Advanced`) | `200 OK` |
| **Read (ერთი)** | `GET` | `/api/skills/:id` | კონკრეტული უნარის მიღება ID-ით | `200 OK` / `404` |
| **Create** | `POST` | `/api/skills` | ახალი უნარის დამატება | `201 Created` / `400` |
| **Update (სრული)** | `PUT` | `/api/skills/:id` | უნარის სრული განახლება | `200 OK` / `404` |
| **Update (ნაწილობრივი)** | `PATCH` | `/api/skills/:id` | უნარის ნაწილობრივი განახლება | `200 OK` / `404` |
| **Delete** | `DELETE` | `/api/skills/:id` | უნარის წაშლა სიიდან | `200 OK` / `404` |

#### POST / PUT Body მაგალითი:
```json
{
  "name": "TypeScript",
  "level": "Intermediate",
  "percentage": 80,
  "category": "frontend"
}
```

---

## 🛠️ პროექტის სტრუქტურა

```text
portfolio-backend/
├── data/
│   ├── userData.js        # მომხმარებლების საწყისი მონაცემები
│   ├── projectsData.js    # პროექტების საწყისი მონაცემები
│   └── skillsData.js      # უნარების საწყისი მონაცემები
├── .env.example           # გარემოს ცვლადების ნიმუში
├── .gitignore             # Git-ის მიერ იგნორირებული ფაილები (node_modules)
├── package.json           # პროექტის კონფიგურაცია და სკრიპტები
├── README.md              # სრული CRUD დოკუმენტაცია
└── server.js              # Express სერვერი CRUD როუტებითა და ლოგერით
```
