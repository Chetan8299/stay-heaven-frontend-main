# Stay Heaven 🌟

![The Stay Heaven home page](docs/home.jpg)

### Website link: [stay-heaven-three.vercel.app](https://stay-heaven-three.vercel.app/)

Stay Heaven is your one-stop platform for finding and listing the perfect stays! With a sleek, user-friendly interface and robust features, this MERN-stack application combines the best of hotel booking platforms, offering a seamless experience for both travelers and property owners.

## 🌍 About Stay Heaven
Stay Heaven was developed as a comprehensive hotel booking platform with an integrated admin and seller system, providing everything from secure user registration and property listings to payment processing. Our mission was to create an all-inclusive experience, catering to guests searching for stays and hosts looking to list properties, with real-time updates and secure transactions.

Built by **Harsh Shukla**, **Meet**, and **Chetan**, this project encapsulates the culmination of countless hours spent on Discord calls, code reviews, and the relentless pursuit of innovation.

## 🚀 Key Features

- **Search**: Find hotels by place, price, rating and facilities.
- **Hotel pages**: Photos, facilities, directions, guest reviews and booking in one place.
- **Secure payments**: Bookings are paid through **Razorpay**.
- **Chat assistant**: Finds hotels, lists the cities we cover, prepares bookings, shows past bookings and files complaints. It always asks for a "yes" before payment.
- **Accounts**: Sign-up with an emailed code, password reset and a profile page.

### Seller Dashboard
- Apply to become a seller, then add and edit hotels, or ask to have one removed.
- Confirm or reject new bookings as they come in.
- See bookings, confirmed sales and what each hotel has earned.

### Admin Dashboard
- Approve or reject new hotels, new sellers and requests to delete a hotel.
- Manage users, hotels and bookings.
- See totals, our fee and bookings by status.

### Live Updates
- New bookings, approvals and status changes appear without refreshing, through **Server-Sent Events (SSE)**.

## 🛠️ Tech Stack

**Frontend** (this repository):
- **React** and **Vite**, with **React Router** and **Redux Toolkit**
- Our own CSS for the look, plus **Tailwind CSS** and **daisyUI**
- **GSAP** and **Lenis** for animation and smooth scrolling
- **Lucide** icons and **React Hot Toast** messages

**Backend** ([separate repository](https://github.com/Chetan8299/stay-heaven-backend)):
- **Node.js** and **Express**
- **MongoDB** with **Mongoose**
- **LangGraph** and **Google Gemini** for the chat assistant
- **Razorpay** for payments, **Cloudinary** for photos and documents, **Nodemailer** for emails

## 🚧 Installation Guide

You need **Node.js 20 or newer** and a **MongoDB** database.

1. **Clone both repositories**:
   ```bash
   git clone https://github.com/Chetan8299/stay-heaven-frontend-main.git
   git clone https://github.com/Chetan8299/stay-heaven-backend.git
   ```

2. **Set the environment variables**: in each folder, copy `.env.example` to `.env` and fill in your own values. The comments in the file explain each one.

3. **Start the backend**:
   ```bash
   cd stay-heaven-backend
   npm install
   npm run dev
   ```

4. **Start the frontend** in a second terminal, then open http://localhost:5173:
   ```bash
   cd stay-heaven-frontend-main
   npm install
   npm run dev
   ```

Other commands: `npm run build` and `npm run lint` in the frontend, `npm test` in the backend.

## ☁️ Deployment

The frontend runs on **Vercel** and the backend on **Render**. If the website's address changes, update these on the backend, without a trailing slash:

| Variable       | Value                                  | Used for                         |
| -------------- | -------------------------------------- | -------------------------------- |
| `CORS_ORIGIN`  | `https://stay-heaven-three.vercel.app` | Letting the website call the API |
| `FRONTEND_URL` | `https://stay-heaven-three.vercel.app` | Links in emails and redirects    |

On Vercel, `VITE_BACKEND_URL` must point to the backend. Redeploy after changing it, because it is built into the site.

## 📁 Folder Structure

```
src/
├── app/            App shell, routes and Redux store
├── features/       One folder per area of the site
│   ├── admin/
│   ├── auth/
│   ├── bookings/
│   ├── chatbot/    No pages: it is a widget shown on every page
│   ├── home/
│   ├── hotels/
│   ├── profile/
│   └── seller/
└── shared/         Components, hooks, helpers and assets used by several features
```

Each feature separates its UI from its logic:

| Folder        | Holds                                                             |
| ------------- | ----------------------------------------------------------------- |
| `services/`   | Every API call, one function per request                          |
| `state/`      | Redux slices with the feature's data                              |
| `hooks/`      | All logic: calls services, live events, forms and validation      |
| `components/` | UI that gets its data and handlers as props                       |
| `pages/`      | One file per route: calls its hook and arranges the components    |

Some features also have `lib/` (plain functions), `data/` (constants) or `art/` (illustrations).

To add a page, put its requests in `services/` and its data in `state/`, write a `useMyPage` hook, then a page that uses it. Never call the API or listen to live events from a component.

Import with the `@/` alias, for example `@/shared/services/api`. Hooks to reuse: `useLoad` (load data when a page opens), `useAction` (run a request and report the result), `useLiveEvent` (live events) and `useTableFilters`.

Environment variables: `VITE_BACKEND_URL`, `VITE_CLOUDINARY_CLOUD_NAME`, `VITE_CLOUDINARY_UPLOAD_PRESET`.

## 💡 Inspiration
This project was conceived by **Harsh**, **Meet**, and **Chetan** in June 2024. It started as a challenge to build a full-stack application and evolved into a passion project. We wanted to create something beyond a simple booking platform — something that would serve as a marketplace for users and property owners alike.

## 👥 Contributors

- **Harsh Shukla** - [LinkedIn](https://www.linkedin.com/in/harsh-shukla-1inkdein/) | [GitHub](https://github.com/Cyb3rGhoul)
- **Meet** - [LinkedIn](https://www.linkedin.com/in/meetbikhani/) | [GitHub](https://github.com/meetbikhani)
- **Chetan** - [LinkedIn](https://www.linkedin.com/in/chetan-singh-168564251/) | [GitHub](https://github.com/Chetan8299/)
