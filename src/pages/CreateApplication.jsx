import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { Toast } from "../components/Toast";

const courses = [
  "Python-разработчик с нуля",
  "Фронтенд-разработка: HTML, CSS, JavaScript",
  "Фулстек-разработчик: полный цикл создания веб-приложений",
  "Java-разработчик: от основ до Spring Boot",
  "C++ для системного программирования",
  "Go-разработчик: создание масштабируемых сервисов",
  "1С-программист: автоматизация бизнес-процессов",
  "QA-инженер: работа с баг-трекерами и инструментами автоматизации",
  "Data Scientist: машинное обучение и статистика",
];

export const CreateApplication = () => {
  const [errors, setErrors] = useState({});
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const redirect = useNavigate();
  const [form, setForm] = useState({
    courseName: courses[0],
    startDate: "",
    paymentMethodId: 1,
    userId: null,
  });

  useEffect(() => {
    const fetchPaymentMethods = async () => {
      try {
        const response = await fetch("/api/payment-methods");
        const { pm } = await response.json();
        setPaymentMethods(pm);
      } catch (error) {
        console.error(error);
      }
    };
    const userId = localStorage.getItem("userId");
    const role = localStorage.getItem("role");
    if (!userId) redirect("/login");
    else if (role === "admin") redirect("/admin");
    else {
      setForm({ ...form, userId: userId });
      fetchPaymentMethods();
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});
    try {
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      });
      if (response.ok) {
        setToastVisible(true);
        setForm({ ...form, courseName: "", startDate: "", paymentMethodId: 1 });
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
      <h1>Новая заявка</h1>
      <Link className="link" to={"/"}>{`⇦ Мои заявки`}</Link>
      <form onSubmit={handleSubmit} className="mt-5">
        <fieldset>
          <label>Наши курсы</label>
          <select
            value={form.courseName}
            onChange={(e) => setForm({ ...form, courseName: e.target.value })}
          >
            <option disabled className={`text-gray-500 text-sm`}>
              Выберите курс:
            </option>
            {courses.map((course, i) => (
              <option key={i} value={course}>
                {course}
              </option>
            ))}
          </select>
          {errors &&
            errors.courseName &&
            errors.courseName.map((er, i) => (
              <span key={i} className="form-error">
                {er}
              </span>
            ))}
        </fieldset>

        <fieldset>
          <label>Дата начала</label>
          <input
            type="date"
            min={new Date().toISOString().substring(0, 10)}
            value={form.startDate}
            onChange={(e) => setForm({ ...form, startDate: e.target.value })}
          />
          {errors &&
            errors.startDate &&
            errors.startDate.map((er, i) => (
              <span key={i} className="form-error">
                {er}
              </span>
            ))}
        </fieldset>

        {paymentMethods.length > 0 && (
          <fieldset>
            <label>Способ оплаты</label>
            {paymentMethods.map((pm) => (
              <label key={pm.id}>
                <input
                  type="radio"
                  value={pm.id}
                  checked={form.paymentMethodId === Number(pm.id)}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      paymentMethodId: Number(e.target.value),
                    })
                  }
                />
                <span className="ml-3">{pm.name}</span>
              </label>
            ))}
            {errors &&
              errors.paymentMethodId &&
              errors.paymentMethodId.map((er, i) => (
                <span key={i} className="form-error">
                  {er}
                </span>
              ))}
          </fieldset>
        )}

        <button
          type="submit"
          className="not-disabled:bg-orange-500"
          disabled={isLoading}
        >
          {!isLoading ? `Отправить` : <div className="spinner"></div>}
        </button>
      </form>
      {toastVisible && (
        <Toast
          text={"Заявка успешно отправлена"}
          setVisible={setToastVisible}
        />
      )}
    </>
  );
};
