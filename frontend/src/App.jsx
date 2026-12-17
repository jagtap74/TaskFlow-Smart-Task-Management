
import { useEffect, useState } from "react";
import API from "./api";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const fetchTasks = async () => {
    try {
      const response = await API.get("/tasks");
      setTasks(response.data);
      setError("");
    } catch (err) {
      setError("Unable to load tasks. Please check backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);


  const handleEdit = (task) => {
    setEditingId(task._id);
    setIsEditing(true);
    setTitle(task.title);
    setDescription(task.description || "");
    setPriority(task.priority || "Medium");
    setDueDate(
      task.dueDate ? task.dueDate.substring(0, 10) : ""
    );
    setError("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setIsEditing(false);
    setTitle("");
    setDescription("");
    setPriority("Medium");
    setDueDate("");
    setError("");
  };



  const addTask = async () => {
    if (!title.trim()) {
      setError("Please enter a task title.");
      return;
    }

    const taskData = {
      title: title.trim(),
      description: description.trim(),
      priority,
      dueDate: dueDate || null,
    };

    try {
      if (isEditing) {
        const response = await API.put(
          `/tasks/${editingId}`,
          taskData
        );

        setTasks((prev) =>
          prev.map((task) =>
            task._id === editingId ? response.data.data : task
          )
        );
      } else {
        const response = await API.post("/tasks", taskData);
        setTasks((prev) => [response.data.data, ...prev]);
      }

      cancelEdit();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to save task."
      );
    }
  };


  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((task) => task._id !== id));
      setError("");
    } catch (err) {
      setError("Unable to delete task.");
    }
  };


  const updateStatus = async (task, newStatus) => {
    try {
      const response = await API.put(`/tasks/${task._id}`, {
        status: newStatus,
      });

      setTasks((prev) =>
        prev.map((t) =>
          t._id === task._id ? response.data.data : t
        )
      );

      setError("");
    } catch (err) {
      setError("Unable to update task.");
    }
  };



  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || task.status === statusFilter;

    return matchesSearch && matchesStatus;
  });


  return (
    <div className="app">
      <header className="header">
        <h1>TaskFlow</h1>
        <p>Smart Task Management Application</p>
      </header>

      <main className="container">
        <h2>My Dashboard</h2>
        <p>Manage your daily tasks efficiently.</p>

        <div className="task-form">
          <input
            type="text"
            placeholder="Enter task title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Enter task description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="Low">Low Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="High">High Priority</option>
          </select>

          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />

          <button onClick={addTask}>
            {isEditing ? "Save Changes" : "+ Add Task"}
          </button>

          {isEditing && (
            <button onClick={cancelEdit}>
              Cancel
            </button>
          )}
        </div>

        {error && <p className="empty">{error}</p>}

        <div className="task-summary">

          <div className="task-summary">
            <div className="summary-card">
              <h3>{tasks.length}</h3>
              <p>Total Tasks</p>
            </div>

            <div className="summary-card">
              <h3>
                {tasks.filter((t) => t.status === "Pending").length}
              </h3>
              <p>Pending</p>
            </div>

            <div className="summary-card">
              <h3>
                {tasks.filter((t) => t.status === "In Progress").length}
              </h3>
              <p>In Progress</p>
            </div>

            <div className="summary-card">
              <h3>
                {tasks.filter((t) => t.status === "Completed").length}
              </h3>
              <p>Completed</p>
            </div>
          </div>
        </div>

        <section className="task-section">
          <h2>My Tasks</h2>

          <div className="task-filters">
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Tasks</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>


          {loading ? (
            <p className="empty">Loading tasks...</p>
          ) : filteredTasks.length === 0 ? (
            <p className="empty">
              No tasks yet. Add your first task!
            </p>
          ) : (
            filteredTasks.map((task) => (
              <div className="task-item" key={task._id}>
                <div>
                  <h3>{task.title}</h3>

                  <p>
                    {task.description || "No description"}
                  </p>

                  <span className={`priority-badge ${task.priority.toLowerCase()}`}>
                    {task.priority} Priority
                  </span>

                  <p>
                    Due Date:{" "}
                    {task.dueDate
                      ? new Date(task.dueDate).toLocaleDateString()
                      : "Not set"}
                  </p>

                  <span className={`status-badge ${task.status.toLowerCase().replace(" ", "-")}`}>
                    {task.status}
                  </span>
                </div>

                <div>
                  <button onClick={() => handleEdit(task)}>
                    Edit
                  </button>


                  <select
                    value={task.status}
                    onChange={(e) => updateStatus(task, e.target.value)}
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>


                  <button onClick={() => deleteTask(task._id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
