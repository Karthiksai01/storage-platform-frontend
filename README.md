# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config({
  extends: [
    // Remove ...tseslint.configs.recommended and replace with this
    ...tseslint.configs.recommendedTypeChecked,
    // Alternatively, use this for stricter rules
    ...tseslint.configs.strictTypeChecked,
    // Optionally, add this for stylistic rules
    ...tseslint.configs.stylisticTypeChecked,
  ],
  languageOptions: {
    // other options...
    parserOptions: {
      project: ['./tsconfig.node.json', './tsconfig.app.json'],
      tsconfigRootDir: import.meta.dirname,
    },
  },
})
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config({
  plugins: {
    // Add the react-x and react-dom plugins
    'react-x': reactX,
    'react-dom': reactDom,
  },
  rules: {
    // other rules...
    // Enable its recommended typescript rules
    ...reactX.configs['recommended-typescript'].rules,
    ...reactDom.configs.recommended.rules,
  },
})
```
Here are **two perfect production-quality README files** — one for **frontend** and one for **backend**.
They follow industry standards and are ready to place inside your GitHub repos.

---

# ✅ **FRONTEND README (storage-platform-frontend)**

Create a file: **`frontend/README.md`**

---

## 📁 Storage Platform – Frontend (React + TypeScript + MUI)

This is the **frontend client application** for the internal **Storage Platform**, built using:

* **React.js (Vite + TypeScript)**
* **Material UI (MUI v5)**
* **Axios**
* **React Router v6**
* **Modern UI with dusky dark theme**

The application replicates a simplified version of Google Drive, with folder navigation, file management, and public share views.

---

## 🚀 Features

### 🔐 Authentication

* Admin login
* JWT stored securely
* Auto redirection for unauthenticated users

### 📂 Folder Management

* View all folders
* Create subfolders
* Rename folders
* Delete folders
* Navigate nested folders
* Share folder publicly

### 📄 File Management

* Add file metadata
* Rename files
* Delete files
* Share files publicly

### 🌐 Public Read-Only Sharing

Anyone with the link can view shared files or folders without login.

---

## 📸 UI Highlights

* Dusky dark theme
* Smooth hover animations
* Modern gradients and shadows
* Professional layout (Header, Dashboard, Folder view, Public Share page)

---

## 📦 Tech Stack

| Technology         | Purpose         |
| ------------------ | --------------- |
| React + TypeScript | Core UI         |
| Vite               | Fast dev server |
| Material UI (MUI)  | Styling         |
| Axios              | API calls       |
| React Router       | Routing         |
| Icon Libraries     | MUI Icons       |

---

## 🛠 Setup Instructions

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/<your-username>/storage-platform-frontend.git
cd storage-platform-frontend
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Setup environment file

Create **`.env`**

```
VITE_API_URL=http://localhost:4000/api
```

### 4️⃣ Start development server

```bash
npm run dev
```

---

## 🔗 Project Structure

```
src/
  components/
  pages/
  services/
  theme/
  App.tsx
  main.tsx
```

---

## 🔌 API Integration

The frontend consumes API endpoints from the backend:

```
POST /auth/login
GET  /folders
GET  /folders/:id
POST /files
...
```

Configure base URL inside:

```
src/services/api.ts
```

---

## 📜 License

This project is for technical demonstration and can be freely used or modified.

---

---