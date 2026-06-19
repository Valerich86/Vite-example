import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export const Login = () => {
  const [form, setForm] = useState({
    login: "",
    password: "",
  });
  const [error, setError] = useState(undefined);
  const [isLoading, setIsLoading] = useState(false);
  const redirect = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(undefined);
    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      });
      if (response.ok) {
        const { id, role } = await response.json();
        localStorage.setItem("userId", id);
        localStorage.setItem("role", role);
        if (role === "user") redirect("/");
        else redirect("/admin");
      } else {
        const { error } = await response.json();
        setError(error);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <h1>Вход</h1>
      <form onSubmit={handleSubmit}>
        <fieldset>
          <label>Логин</label>
          <input
            value={form.login}
            onChange={(e) => setForm({ ...form, login: e.target.value })}
          />
        </fieldset>
        <fieldset>
          <label>Пароль</label>
          <input
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </fieldset>
        {error && <span className="form-error">{error}</span>}
        <button
          type="submit"
          className="not-disabled:bg-orange-500"
          disabled={isLoading}
        >
          {!isLoading ? `Войти` : <div className="spinner"></div>}
        </button>
        <Link className="link" to={"/register"}>
          Ещё не зарегистрированы? ⇨
        </Link>
      </form>
    </>
  );
};
