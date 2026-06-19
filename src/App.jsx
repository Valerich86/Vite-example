import { Routes, Route, Link, useLocation } from "react-router-dom";
import Applications from "./pages/Applications";
import { Register } from "./pages/Register";
import { Login } from "./pages/Login";
import { CreateApplication } from "./pages/CreateApplication";
import Admin from "./pages/Admin";

const links = [
  { href: "/", name: "Главная" },
  { href: "/register", name: "Регистрация" },
  { href: "/login", name: "Вход" },
  { href: "/admin", name: "Админ" },
  { href: "/createApp", name: "Новая заявка" },
];

function App() {
  const location = useLocation();

  return (
      <div className="min-h-screen px-3 sm:px-15 lg:px-25 pt-5 pb-20 text-[16px] sm:text-[14px] text-gray-900">
        <Routes location={location} key={location.pathname}>
          <Route key={"applications"} path="/" element={<Applications />} />
          <Route key={"register"} path="/register" element={<Register />} />
          <Route key={"login"} path="/login" element={<Login />} />
          <Route key={"createApp"} path="/createApp" element={<CreateApplication />} />
          <Route key={"admin"} path="/admin" element={<Admin />} />
        </Routes>
      </div>
  );
}

export default App;
