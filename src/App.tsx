import "./App.css";
import { useState, useEffect } from "react";
import { Plus, Trash2, Pencil, Check, X, CheckCheck } from "lucide-react";

interface Task {
  id: string;
  title: string;
  completed: boolean;
}

type TaskFilter = "all" | "pending" | "completed";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<Task[]>(() => {
    const savedTasks = localStorage.getItem("nexo-tasks");

    if (savedTasks) {
      try {
        return JSON.parse(savedTasks) as Task[];
      } catch {
        return [];
      }
    }

    return [];
  });

  const [editingTaskID, setEditingTaskID] = useState<string | null>(null);
  const [editingTaskTitle, setEditingTaskTitle] = useState("");
  const [filter, setFilter] = useState<TaskFilter>("all");

  useEffect(() => {
    localStorage.setItem("nexo-tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask() {
    if (task.trim() === "") {
      return;
    }

    setTasks([
      ...tasks,
      {
        id: crypto.randomUUID(),
        title: task.trim(),
        completed: false,
      },
    ]);

    setTask("");
  }

  function deleteTask(id: string) {
    const newTasks = tasks.filter((task) => task.id !== id);
    setTasks(newTasks);

    if (editingTaskID === id) {
      setEditingTaskID(null);
    }
  }

  function toggleTask(id: string) {
    const newTasks = tasks.map((task) => {
      if (task.id === id) {
        return { ...task, completed: !task.completed };
      }

      return task;
    });

    setTasks(newTasks);
  }

  function renameTask(id: string, newTitle: string) {
    const newTasks = tasks.map((task) => {
      if (task.id === id) {
        return { ...task, title: newTitle };
      }

      return task;
    });

    setTasks(newTasks);
  }

  function saveTask(id: string) {
    if (editingTaskTitle.trim() === "") {
      return;
    }

    renameTask(id, editingTaskTitle.trim());
    setEditingTaskID(null);
  }

  const completedTasks = tasks.filter((task) => task.completed).length;
  const pendingTasks = tasks.length - completedTasks;

  const filteredTasks = tasks.filter((task) => {
    if (filter === "pending") {
      return !task.completed;
    }

    if (filter === "completed") {
      return task.completed;
    }

    return true;
  });

  const progress =
    tasks.length === 0 ? 0 : Math.round((completedTasks / tasks.length) * 100);

  return (
    <main className="app-container">
      <header className="app-header">
        <div className="brand">
          <div className="brand-icon">
            <CheckCheck size={24} />
          </div>
          <span>NEXO</span>
        </div>

        <div className="header-text">
          <p className="eyebrow">ORGANIZE SUA ROTINA</p>
          <h1>
            Suas tarefas, <span>em ordem.</span>
          </h1>
          <p className="subtitle">
            Um passo de cada vez. Organize seu dia e acompanhe seu progresso.
          </p>
        </div>
      </header>

      <section className="task-panel">
        <div className="panel-heading">
          <div>
            <h2>Minha lista</h2>
            <p>Gerencie suas atividades diárias</p>
          </div>

          <div className="task-counter">
            <span>{tasks.length}</span>
            <small>{tasks.length === 1 ? "tarefa" : "tarefas"}</small>
          </div>
        </div>

        <form
          className="task-form"
          onSubmit={(event) => {
            event.preventDefault();
            addTask();
          }}
        >
          <input
            type="text"
            placeholder="O que você precisa fazer?"
            value={task}
            onChange={(event) => setTask(event.target.value)}
          />

          <button type="submit" className="add-button">
            <Plus size={18} />
            Adicionar
          </button>
        </form>

        <div className="task-summary">
          <span>
            {completedTasks} de {tasks.length} concluídas
          </span>
          <span>
            {tasks.length === 0
              ? "Comece adicionando uma tarefa"
              : `${progress}% concluído`}
          </span>
        </div>

        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>

        <div className="list-heading">
          <h3>Suas atividades</h3>
          <span>{pendingTasks} pendentes</span>
        </div>

        <div className="task-filters">
          <button
            type="button"
            className={`filter-button ${filter === "all" ? "active" : ""}`}
            onClick={() => setFilter("all")}
          >
            Todas <span>{tasks.length}</span>
          </button>

          <button
            type="button"
            className={`filter-button ${filter === "pending" ? "active" : ""}`}
            onClick={() => setFilter("pending")}
          >
            Pendentes <span>{pendingTasks}</span>
          </button>

          <button
            type="button"
            className={`filter-button ${filter === "completed" ? "active" : ""}`}
            onClick={() => setFilter("completed")}
          >
            Concluídas <span>{completedTasks}</span>
          </button>
        </div>

        <div className="task-list">
          {filteredTasks.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">
                <CheckCheck size={32} />
              </div>

              <h3>
                {tasks.length === 0
                  ? "Nenhuma tarefa por enquanto"
                  : "Nenhuma tarefa encontrada"}
              </h3>

              <p>
                {tasks.length === 0
                  ? "Adicione uma atividade acima para começar a organizar seu dia."
                  : "Não existem tarefas nessa categoria."}
              </p>
            </div>
          ) : (
            filteredTasks.map((task) => (
              <div
                className={`task-item ${task.completed ? "completed" : ""}`}
                key={task.id}
              >
                <button
                  type="button"
                  className={`check-button ${task.completed ? "checked" : ""}`}
                  onClick={() => toggleTask(task.id)}
                  aria-label={
                    task.completed ? "Reabrir tarefa" : "Concluir tarefa"
                  }
                  title={task.completed ? "Reabrir tarefa" : "Concluir tarefa"}
                >
                  {task.completed && "✓"}
                </button>

                <div className="task-content">
                  {editingTaskID === task.id ? (
                    <input
                      className="edit-input"
                      value={editingTaskTitle}
                      onChange={(event) =>
                        setEditingTaskTitle(event.target.value)
                      }
                      autoFocus
                    />
                  ) : (
                    <span className="task-title">{task.title}</span>
                  )}
                </div>

                <div className="task-actions">
                  {editingTaskID === task.id ? (
                    <>
                      <button
                        type="button"
                        className="action-button save-button"
                        onClick={() => saveTask(task.id)}
                        aria-label="Salvar tarefa"
                        title="Salvar"
                      >
                        <Check size={18} />
                      </button>

                      <button
                        type="button"
                        className="action-button cancel-button"
                        onClick={() => setEditingTaskID(null)}
                        aria-label="Cancelar edição"
                        title="Cancelar"
                      >
                        <X size={18} />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        className="action-button edit-button"
                        onClick={() => {
                          setEditingTaskID(task.id);
                          setEditingTaskTitle(task.title);
                        }}
                        aria-label="Editar tarefa"
                        title="Editar"
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        type="button"
                        className="action-button delete-button"
                        onClick={() => deleteTask(task.id)}
                        aria-label="Excluir tarefa"
                        title="Excluir"
                      >
                        <Trash2 size={18} />
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      <footer className="app-footer">
        <span>NEXO</span> · Simples, organizado e produtivo.
      </footer>
    </main>
  );
}

export default App;
