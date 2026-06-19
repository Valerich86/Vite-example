import React, { useState, useEffect } from "react";
import { MdNavigateBefore, MdNavigateNext } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { Loading } from "../components/Loading";
import { AppItem } from "../components/AppItem";

export default function Admin() {
  const itemsPerPage = 6;
  const [paginatedApps, setPaginatedApps] = useState([]);
  const [apps, setApps] = useState([]);
  const [statuses, setStatuses] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [filter, setFilter] = useState({ loginString: "", statusId: 0 });
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [refresh, setRefresh] = useState(false);
  const redirect = useNavigate();

  // Загрузка статусов
  const fetchStatuses = async () => {
    try {
      const response = await fetch("/api/application-statuses");
      const { statuses } = await response.json();
      setStatuses(statuses);
    } catch (error) {
      console.error(error);
    }
  };

  // Загрузка заявок
  const fetchApplications = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/admin/applications`);
      const { apps } = await response.json();
      setApps(apps);
      applyFilterAndPagination(apps, filter, currentPage);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const applyFilterAndPagination = (allApps, currentFilter, page = 1) => {
    let filtered = [...allApps];
    if (currentFilter.loginString.length > 2) {
      filtered = filtered.filter((app) =>
        app.user_login
          .toLowerCase()
          .includes(currentFilter.loginString.toLowerCase()),
      );
    }
    if (currentFilter.statusId !== 0) {
      filtered = filtered.filter(
        (app) => app.status_id === currentFilter.statusId,
      );
    }
    const newTotalPages = Math.ceil(filtered.length / itemsPerPage);
    setTotalPages(newTotalPages === 0 ? 1 : newTotalPages);
    const startIndex = (page - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginated = filtered.slice(startIndex, endIndex);
    setPaginatedApps(paginated);
    setCurrentPage(page);
  };

  useEffect(() => {
    applyFilterAndPagination(apps, filter, 1);
  }, [filter]);

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (!role || role !== "admin") {
      redirect("/login");
      return;
    }
    fetchStatuses();
    fetchApplications();
  }, [refresh]);

  const handleFilterClear = () => {
    setFilter({ loginString: "", statusId: 0 });
    applyFilterAndPagination(apps, { loginString: "", statusId: 0 }, 1);
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      applyFilterAndPagination(apps, filter, newPage);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      handlePageChange(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      handlePageChange(currentPage - 1);
    }
  };

  const handleUpdateStatus = (appId, newStatusId) => {
    const tmp = apps;
    for (let app of tmp) {
      if (app.id === appId) app.status_id = newStatusId;
    }
    setApps(tmp);
    applyFilterAndPagination(tmp, filter, currentPage);
  }

  return (
    <>
      <h1>Панель администратора</h1>
      <fieldset className="mb-5">
        <label>Фильтры</label>
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
          <div className="w-50">
            <input
              value={filter.loginString}
              placeholder="По логину (от 3 символов)"
              onChange={(e) =>
                setFilter({ ...filter, loginString: e.target.value })
              }
            />
          </div>
          <div className="w-50">
            <select
              value={filter.statusId}
              onChange={(e) =>
                setFilter({ ...filter, statusId: Number(e.target.value) })
              }
            >
              <option value={0}>Все статусы</option>
              {statuses.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
          <button
            className="bg-red-700 w-50"
            onClick={handleFilterClear}
            disabled={isLoading}
          >
            Сбросить
          </button>
        </div>
      </fieldset>

      {isLoading && <Loading />}

      {apps.length === 0 && !isLoading && (
        <div className="w-full flex justify-center py-10">
          <p>Заявок пока нет...</p>
        </div>
      )}

      {paginatedApps.length === 0 &&
        !isLoading &&
        (filter.loginString.length > 2 || filter.statusId !== 0) && (
          <div className="w-full flex justify-center py-25">
            <p>По заданным фильтрам заявок не найдено</p>
          </div>
        )}

      {apps.length > 0 && paginatedApps.length > 0 && !isLoading && (
        <>
          <div className="w-full overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Логин</th>
                  <th>Курс</th>
                  <th>Дата начала</th>
                  <th>Способ оплаты</th>
                  <th>Статус</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {paginatedApps.map((app) => (
                  <AppItem
                    key={app.id}
                    app={app}
                    statuses={statuses}
                    setRefresh={setRefresh}
                    setNewStatus={handleUpdateStatus}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Пагинация */}
      {totalPages > 1 && (
        <div className="mt-5 w-full flex justify-center items-center gap-5">
          <button
            className="not-disabled:bg-gray-900 w-8"
            onClick={handlePrevPage}
            disabled={currentPage === 1}
          >
            <MdNavigateBefore size={30}/>
          </button>
          <p>
            стр.{currentPage} из {totalPages}
          </p>
          <button
            className="not-disabled:bg-gray-900 w-8"
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
          >
            <MdNavigateNext size={30}/>
          </button>
        </div>
      )}
    </>
  );
}
