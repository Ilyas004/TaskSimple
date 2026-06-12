import { useEffect, useState } from "react";
import api from "./api";

function App() {

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const loadTasks = async () => {
    const res = await api.get("/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const addTask = async () => {
    if (!title.trim()) return;

    await api.post("/tasks", {
      title
    });

    setTitle("");
    loadTasks();
  };

  const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}`);
    loadTasks();
  };

  const toggleTask = async (id) => {
    await api.put(`/tasks/${id}`);
    loadTasks();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Планировщик задач</h1>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Новая задача"
      />

      <button onClick={addTask}>
        Добавить
      </button>

      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            <span
              style={{
                textDecoration:
                  task.completed
                    ? "line-through"
                    : "none",
                cursor: "pointer"
              }}
              onClick={() => toggleTask(task.id)}
            >
              {task.title}
            </span>

            <button
              onClick={() => deleteTask(task.id)}
            >
              Удалить
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;