import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export const Register = () => {
  const [form, setForm] = useState({
    fio: "",
    email: "",
    login: "",
    password: "",
    phone: "",
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const redirect = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});
    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      });
      if (response.ok) {
        const { id } = await response.json();
        localStorage.setItem("userId", id);
        localStorage.setItem("role", "user");
        redirect("/");
      } else {
        const { errors } = await response.json();
        setErrors(errors);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <h1>Регистрация</h1>
      <form onSubmit={handleSubmit}>
        <fieldset>
          <label>ФИО</label>
          <input
            value={form.fio}
            onChange={(e) => setForm({ ...form, fio: e.target.value })}
            required
            autoFocus
            pattern="^[А-Яа-яЁё\s]+$"
          />
          {errors &&
            errors.fio &&
            errors.fio.map((er, i) => (
              <span key={i} className="form-error">
                {er}
              </span>
            ))}
        </fieldset>
        <fieldset>
          <label>E-mail</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          {errors &&
            errors.email &&
            errors.email.map((er, i) => (
              <span key={i} className="form-error">
                {er}
              </span>
            ))}
        </fieldset>
        <fieldset>
          <label>Логин</label>
          <input
            value={form.login}
            onChange={(e) => setForm({ ...form, login: e.target.value })}
            pattern="^[a-zA-Z0-9]+$"
            minLength={6}
            required
          />
          {errors &&
            errors.login &&
            errors.login.map((er, i) => (
              <span key={i} className="form-error">
                {er}
              </span>
            ))}
        </fieldset>
        <fieldset>
          <label>Пароль</label>
          <input
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            minLength={8}
            required
          />
          {errors &&
            errors.password &&
            errors.password.map((er, i) => (
              <span key={i} className="form-error">
                {er}
              </span>
            ))}
        </fieldset>
        <fieldset>
          <label>Телефон</label>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            pattern="^8\(\d{3}\)\d{3}-\d{2}-\d{2}$"
            minLength={6}
            required
          />
          {errors &&
            errors.phone &&
            errors.phone.map((er, i) => (
              <span key={i} className="form-error">
                {er}
              </span>
            ))}
        </fieldset>
        <button
          type="submit"
          className="not-disabled:bg-orange-500"
          disabled={isLoading}
        >
          {!isLoading ? `Зарегистрироваться` : <div className="spinner"></div>}
        </button>
        <Link className="link" to={"/login"}>
          Уже зарегистрированы? ⇨
        </Link>
      </form>
    </>
  );
};
