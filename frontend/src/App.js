import { useState, useEffect } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [apiStatus, setApiStatus] = useState("verificando...");

  const API_URL = "http://localhost:3001";

  useEffect(() => {
    fetch(`${API_URL}/health`)
      .then((res) => res.json())
      .then((data) => setApiStatus(data.status))
      .catch(() => setApiStatus("OFFLINE"));
  }, []);

  useEffect(() => {
    fetch(`${API_URL}/tasks`)
      .then((res) => res.json())
      .then((data) => setTasks(data))
      .catch((err) => console.error("Erro ao buscar tarefas:", err));
  }, []);

  function addTask() {
    if (!newTask.trim()) return;
    fetch(`${API_URL}/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTask }),
    })
      .then((res) => res.json())
      .then((task) => {
        setTasks([...tasks, task]);
        setNewTask("");
      });
  }

  function toggleTask(id) {
    fetch(`${API_URL}/tasks/${id}`, { method: "PUT" })
      .then((res) => res.json())
      .then((updated) =>
        setTasks(tasks.map((t) => (t.id === updated.id ? updated : t)))
      );
  }

  function deleteTask(id) {
    fetch(`${API_URL}/tasks/${id}`, { method: "DELETE" }).then(() =>
      setTasks(tasks.filter((t) => t.id !== id))
    );
  }

  return (
    <div style={{ maxWidth: 600, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1>Lista de tarefas</h1>
      <p>Status da API: <strong>{apiStatus}</strong></p>

      <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
          placeholder="Nova tarefa..."
          style={{ flex: 1, padding: 8, fontSize: 16 }}
        />
        <button onClick={addTask} style={{ padding: "8px 16px" }}>
          Adicionar
        </button>
      </div>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map((task) => (
          <li
            key={task.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: 12,
              marginBottom: 8,
              background: "#f5f5f5",
              borderRadius: 8,
            }}
          >
            <span
              onClick={() => toggleTask(task.id)}
              style={{
                cursor: "pointer",
                textDecoration: task.done ? "line-through" : "none",
                color: task.done ? "#999" : "#000",
              }}
            >
              {task.done ? "✅" : "⬜"} {task.title}
            </span>
            <button onClick={() => deleteTask(task.id)}>🗑️</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;