# FirstApp basic backend

A beginner-friendly Express + MongoDB backend for the registration form in the uploaded React project.

## 1. Install

```bash
npm install
```

## 2. Configure MongoDB

Copy `.env.example` to `.env` and set your MongoDB connection string.

Local MongoDB:
```env
MONGO_URI=mongodb://127.0.0.1:27017/firstapp
```

MongoDB Atlas: paste your Atlas connection string into `MONGO_URI` and replace the username, password and database name as needed.

## 3. Run

```bash
npm run dev
```

API runs at `http://localhost:5000`.

## API endpoints

| Method | URL | Purpose |
|---|---|---|
| POST | `/api/registrations` | Create registration |
| GET | `/api/registrations` | Get all registrations |
| GET | `/api/registrations/:id` | Get one registration |
| PUT | `/api/registrations/:id` | Update registration |
| DELETE | `/api/registrations/:id` | Delete registration |

## Frontend connection

Install Axios in the React project if needed:
```bash
npm install axios
```

Example submit handler:
```js
import axios from "axios";

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post(
      "http://localhost:5000/api/registrations",
      formData
    );
    alert(response.data.message);
  } catch (error) {
    alert(error.response?.data?.message || "Registration failed");
    console.log(error.response?.data);
  }
};
```

The form's `photo` field is currently a browser File object. This basic backend accepts a `photo` string (for example, a filename or URL), not a raw file upload. File upload can be added separately with Multer.

## Important security note

This is a learning starter. It stores the password field as supplied so the schema is easy to understand; do not deploy it or collect real passwords in this state. Before real use, hash passwords with bcrypt, add authentication/rate limiting, and never return password fields. The list/detail endpoints already exclude password from their responses.
