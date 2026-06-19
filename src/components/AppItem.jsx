import React, { useState } from "react";
import { Toast } from "./Toast";

export const AppItem = ({ app, setNewStatus, statuses, setRefresh }) => {
  const [statusId, setStatusId] = useState(app.status_id);
  const [btnDisabled, setBtnDisabled] = useState(true);
  const [showToast, setShowToast] = useState(false);

  const onChangeStatus = (newStatus) => {
    setStatusId(newStatus);
    setBtnDisabled(false);
  };

  const handleUpdateStatus = async () => {
    try {
      const response = await fetch(`/api/admin/applications/${app.id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status_id: Number(statusId) }),
      });
      if (response.ok) {
        setBtnDisabled(true);
        setShowToast(true);
        setNewStatus(app.id, Number(statusId));
        // setTimeout(() => {
        //   setRefresh((prev) => !prev);
        // }, 3000)
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <tr key={app.id}>
      <td>{app.id}</td>
      <td>{app.user_login}</td>
      <td>{app.course_name}</td>
      <td>{new Date(app.start_date).toLocaleDateString()}</td>
      <td>{app.payment_method}</td>
      <td>
        <select
          value={statusId}
          onChange={(e) => onChangeStatus(e.target.value)}
        >
          {statuses.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </td>
      <td>
        <button
          className="w-8 not-disabled:bg-orange-500"
          onClick={handleUpdateStatus}
          disabled={btnDisabled}
        >
          ✓
        </button>
      </td>
      {showToast && (
        <Toast
          text={`Статус заявки ID=${app.id} изменён`}
          setVisible={setShowToast}
        />
      )}
    </tr>
  );
};
