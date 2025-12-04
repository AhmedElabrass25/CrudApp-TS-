# 🛒 Product Management App (React + TypeScript)

A simple and clean **product management application** built with **React 19**, **TypeScript**, and **TailwindCSS**, featuring reusable UI components, category selection, product validations, and localStorage persistence.

This project allows you to **add, edit, and delete products**, with **form validation**, **color selection**, and **category assignment**, all in a smooth user experience powered by **React Hot Toast**.

---

## 🚀 Features

- ✔️ Add new product
- ✔️ Edit existing product
- ✔️ Delete product
- ✔️ LocalStorage persistence
- ✔️ Select product colors
- ✔️ Category selection
- ✔️ Fully typed with **TypeScript**
- ✔️ Reusable components (Input + ErrorMessage)
- ✔️ Responsive design
- ✔️ Clean UI using **HeadlessUI** + **HeroIcons** + **Lucide**

---

## 🧩 Tech Stack

| Library                    | Usage                                     |
| -------------------------- | ----------------------------------------- |
| **React 19**               | Main UI library                           |
| **TypeScript**             | Strong typing and safer code              |
| **HeadlessUI**             | Accessible & customizable UI interactions |
| **HeroIcons**              | Beautiful icons                           |
| **Lucide React**           | Additional icon set                       |
| **React Hot Toast**        | Toast notifications                       |
| **UUID**                   | Generate unique product IDs               |
| **TailwindCSS** (optional) | Styling                                   |

---

## 📁 Project Structure

```
src/
 ├── components/
 │    ├── Input.tsx
 │    ├── ErrorMessage.tsx
 │    ├── ProductCard.tsx
 │    ├── Modals/
 │    │     ├── AddProductModal.tsx
 │    │     └── EditProductModal.tsx
 │
 ├── pages/
 │    └── App.tsx
 │
 ├── types/
 │    └── interfaces.ts
 │
 ├── utils/
 │    └── validation.ts
 │
 └── hooks/
      └── useLocalStorage.ts
```

---

## 📦 Installation

1. Clone the repository:

```bash
git clone https://github.com/your-username/your-repo.git
cd your-repo
```

2. Install dependencies:

```bash
npm install
```

3. Start development server:

```bash
npm run dev
```

---

## 🔧 How to Use

### ➕ Add a Product

- Fill the form (title, description, image URL, price…)
- Choose colors
- Select category
- Submit

### ✏️ Edit a Product

- Click the **Edit** button in a product card
- Update fields
- Save changes

### 🗑️ Delete a Product

- Click **Delete**
- Confirm removal
- Product disappears from UI + localStorage

---

## 🧪 Reusable Components

### ✔️ Input Component

Custom `<Input />` wrapper with label + styles + accessibility.

### ✔️ ErrorMessage

Reusable error message shown under fields after validation.

---

## 🔒 Validation

Validation handled inside:

```
utils/validation.ts
```

It validates:

- title
- description
- image URL
- price

---

## 💾 Local Storage

The app uses:

```ts
localStorage.setItem("products", JSON.stringify(products));
```

So your products remain saved even after refresh.

---

## 📸 Screenshots

_(Add your screenshots here if you want)_

---

## 🤝 Contributing

Pull requests are welcome!

---

## 📝 License

This project is open-source.

---

## 👨‍💻 Author

**Ahmed Elabrass**
Frontend Developer (React & TypeScript)
