import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Loading } from "../components/Loading";
import { ReviewForm } from "../components/ReviewForm";
import Slider from "../components/Slider";

export default function Applications() {
  const [apps, setapps] = useState([]);
  const [userId, setuserId] = useState(undefined);
  const [reviewDisabled, setReviewDisabled] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const redirect = useNavigate();

  useEffect(() => {
    const fetchApps = async (userId) => {
      try {
        const response = await fetch(`/api/applications/my?user_id=${userId}`);
        if (response.ok) {
          const { apps, has_completed } = await response.json();
          if (has_completed) setReviewDisabled(false);
          setapps(apps);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    const userId = localStorage.getItem("userId");
    const role = localStorage.getItem("role");
    if (!userId) redirect("/login");
    else if (role === "admin") redirect("/admin");
    else {
      setuserId(userId);
      fetchApps(userId);
    }
  }, []);

  return (
    <>
      <h1>Мои заявки</h1>
      <button
        onClick={() => redirect("/createApp")}
        className="not-disabled:bg-orange-500 px-10 mb-5"
      >
        Новая
      </button>
      <Slider />
      {isLoading && <Loading />}
      {apps.length === 0 && !isLoading && <p>Заявки отсутствуют</p>}
      {apps.length > 0 && !isLoading && (
        <>
          <div className="w-full overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th>№</th>
                  <th>Курс</th>
                  <th>Дата начала</th>
                  <th>Статус</th>
                  <th>Способ оплаты</th>
                </tr>
              </thead>
              <tbody>
                {apps.map((app, i) => (
                  <tr key={i}>
                    <td className="text-center">{++i}</td>
                    <td>{app.course_name}</td>
                    <td>{new Date(app.start_date).toLocaleDateString()}</td>
                    <td>{app.status_name}</td>
                    <td>{app.payment_method}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ReviewForm disabled={reviewDisabled} userId={userId} />
        </>
      )}
    </>
  );
}
