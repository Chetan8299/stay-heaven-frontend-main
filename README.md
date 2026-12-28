# Stay Heaven 🌟

![Stay Heaven](https://github.com/Cyb3rGhoul/Stay-Heaven/blob/main/src/assets/stayheaven.png?raw=true) 
### Website link: [stayheaven.vercel.app](https://stayheaven.vercel.app)

Stay Heaven is your one-stop platform for finding and listing the perfect stays! With a sleek, user-friendly interface and robust features, this MERN-stack application combines the best of hotel booking platforms, offering a seamless experience for both travelers and property owners.

## 🌍 About Stay Heaven
Stay Heaven was developed as a comprehensive hotel booking platform with an integrated admin and seller system, providing everything from secure user registration and property listings to payment processing. Our mission was to create an all-inclusive experience, catering to guests searching for stays and hosts looking to list properties, with real-time updates and secure transactions.

Built by **Harsh Shukla**, **Meet**, and **Chetan**, this project encapsulates the culmination of countless hours spent on Discord calls, code reviews, and the relentless pursuit of innovation.

## 🚀 Key Features

- **User Interface**: A modern, responsive landing page showcasing top hotels.
- **Advanced Search**: Real-time filters and sorting to match guests' needs precisely.
- **Hotel Pages**: Each hotel listing is enriched with booking details, user reviews, and a comment section.
- **Secure Payments**: Powered by **Razorpay** for safe and seamless transactions.
  
### Admin Dashboard
- Manage users and content, oversee bookings, and monitor site activity with a visually intuitive interface.
- Real-time booking management, user monitoring, and data visualization for quick insights.
  
### Seller Dashboard
- Property owners can create and list properties in real-time.
- Instant updates to the admin dashboard upon new listings, allowing for immediate review and approval.
- Ability to manage property bookings, view profit analytics, and monitor booking status (successful, pending) with real-time data.

## 🛠️ Tech Stack

**Frontend**: 
- **React** with **Tailwind CSS** for a visually appealing and responsive design.
- **DaisyUI** and **Toastify** for seamless UI elements and notification handling.
- **React Router** for SPA navigation.
  
**Backend**:
- **Node.js** and **Express.js** for scalable server management.
- **MongoDB** for dynamic data storage.
- **Redis** for caching and fast data retrieval.
  
**Additional Tools**:
- **Server-Sent Events (SSE)** for real-time updates.
- **Razorpay** for secure payment processing.
- **Lucid** for enhanced icons and visuals.

## 📊 Real-Time Features

- **Instant updates** across the platform through **Server-Sent Events**.
- **Live status tracking** for bookings, property listings, and admin approvals.
- **Graphical representations** in dashboards for quick data analysis.

## 🚧 Installation Guide

1. **Clone the Repositories**:
   - Frontend: [Link to Front-end GitHub Repo](https://github.com/Cyb3rGhoul/Stay-Heaven)
   - Backend: [Link to Back-end GitHub Repo](https://github.com/Chetan8299/stay-heaven-backend)

2. **Setup Environment Variables**: 
   - In both the frontend and backend, copy `.env.example` to `.env` and fill in your own values.

3. **Install Dependencies**:
   ```bash
   cd frontend
   npm install
   cd ../backend
   npm install


4. **Run Application**:
   - Frontend: `npm run dev` in the frontend directory.
   - Backend: `npm run dev` in the backend directory.

## 📁 Folder Structure

```
src/
├── app/            App shell, routes and Redux store
├── features/       One folder per area of the site
│   ├── admin/
│   ├── auth/
│   ├── bookings/
│   ├── chatbot/    No pages: it is a widget shown on every page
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

Some features also have `lib/` (plain functions) or `data/` (constants).

To add a page, put its requests in `services/` and its data in `state/`, write a `useMyPage` hook, then a page that uses it. Never call the API or listen to live events from a component.

Import with the `@/` alias, for example `@/shared/services/api`. Hooks to reuse: `useLoad` (load data when a page opens), `useAction` (run a request and report the result), `useLiveEvent` (live events) and `useTableFilters`.

Environment variables: `VITE_BACKEND_URL`, `VITE_CLOUDINARY_CLOUD_NAME`, `VITE_CLOUDINARY_UPLOAD_PRESET`.

## 💡 Inspiration
This project was conceived by **Harsh**, **Meet**, and **Chetan** in June 2024. It started as a challenge to build a full-stack application and evolved into a passion project. We wanted to create something beyond a simple booking platform — something that would serve as a marketplace for users and property owners alike.

## 👥 Contributors

- **Harsh Shukla** - [LinkedIn](https://www.linkedin.com/in/harsh-shukla-1inkdein/) | [GitHub](https://github.com/Cyb3rGhoul)
- **Meet** - [LinkedIn](https://www.linkedin.com/in/meetbikhani/) | [GitHub](https://github.com/meetbikhani)
- **Chetan** - [LinkedIn](https://www.linkedin.com/in/chetan-singh-168564251/) | [GitHub](https://github.com/Chetan8299/)
