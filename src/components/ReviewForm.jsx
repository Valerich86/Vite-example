import { useState } from "react";
import { Toast } from "./Toast";

export const ReviewForm = ({ disabled, userId }) => {
  const [text, setText] = useState("");
  const [isLoading, setisLoading] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setisLoading(true);
    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ text: text, user_id: userId }),
      });
      if (response.ok) {
      setToastVisible(true);
      setText("");
      } else {
        const { errors } = await response.json();
        setErrors(errors);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setisLoading(false);
    }
  };

  return (
    <>
      <form className="mt-10 relative" onSubmit={handleSubmit}>
        <fieldset className="relative">
          <label>Добавьте отзыв</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={disabled}
            className={`${disabled ? "cursor-not-allowed opacity-50 bg-gray-200" : ""} resize-none`}
            style={{ height: "150px" }}
          />
          {disabled && (
            <span className="form-error absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center">
              Отзыв доступен после завершения курса
            </span>
          )}
        </fieldset>
        {errors &&
          Object.entries(errors).map(([field, fieldErrors]) =>
            fieldErrors
              ?.map((err, i) => (
                <span key={i} className="form-error">
                  {err}
                </span>
              ))
              .flat(),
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
        <Toast text={"Отзыв успешно отправлен"} setVisible={setToastVisible} />
      )}
    </>
  );
};
