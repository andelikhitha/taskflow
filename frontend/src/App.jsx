
import { useState, useEffect } from "react";
import "./App.css";

const API = "http://localhost:5000/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("");
  const [loading, setLoading] = useState(true);
  const [activePage, setActivePage] = useState("Dashboard");

  const [editingTask, setEditingTask] = useState(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("taskflow-theme") || "dark";
  });

  // Apply and save theme
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("taskflow-theme", theme);
  }, [theme]);

  // Fetch tasks
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await fetch(API);

      if (!response.ok) {
        throw new Error("Failed to fetch tasks");
      }

      const data = await response.json();
      setTasks(data);
    } catch (error) {
      alert("Could not load tasks. Check backend server.");
    } finally {
      setLoading(false);
    }
  };

  // Add new task
  const addTask = async () => {
    if (!title.trim()) {
      alert("Please enter a task title");
      return;
    }

    if (!priority) {
      alert("Please select task priority");
      return;
    }

    try {
      const response = await fetch(API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          priority: priority,
          status: "Pending"
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to add task");
      }

      const newTask = await response.json();

      setTasks(current => [...current, newTask]);
      setTitle("");
      setDescription("");
      setPriority("");
    } catch (error) {
      alert(error.message);
    }
  };

  // Start editing a task
  const startEdit = (task) => {
    setEditingTask({
      _id: task._id,
      title: task.title,
      description: task.description || "",
      priority: task.priority || "",
      status: task.status
    });
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingTask(null);
  };

  // Save edited task
  const saveEdit = async () => {
    if (!editingTask.title.trim()) {
      alert("Please enter a task title");
      return;
    }

    if (!editingTask.priority) {
      alert("Please select task priority");
      return;
    }

    try {
      const response = await fetch(`${API}/${editingTask._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title: editingTask.title.trim(),
          description: editingTask.description.trim(),
          priority: editingTask.priority,
          status: editingTask.status
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to update task");
      }

      const updatedTask = await response.json();

      setTasks(current =>
        current.map(task =>
          task._id === updatedTask._id ? updatedTask : task
        )
      );

      setEditingTask(null);
      alert("Task updated successfully!");
    } catch (error) {
      alert(error.message);
    }
  };

  // Update task status
  const updateStatus = async (id, status) => {
    const dbStatus = status === "To Do" ? "Pending" : status;

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          status: dbStatus
        })
      });

      if (!response.ok) {
        throw new Error("Failed to update task");
      }

      const updatedTask = await response.json();

      setTasks(current =>
        current.map(task =>
          task._id === id ? updatedTask : task
        )
      );
    } catch (error) {
      alert(error.message);
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Failed to delete task");
      }

      setTasks(current =>
        current.filter(task => task._id !== id)
      );

      if (editingTask?._id === id) {
        setEditingTask(null);
      }
    } catch (error) {
      alert(error.message);
    }
  };

  // Search and filter tasks
  const filteredTasks = tasks.filter(task => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      task.title.toLowerCase().includes(searchText) ||
      (task.description || "").toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === "All" || task.status === statusFilter;

    const matchesPriority =
      priorityFilter === "All" || task.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  const getStatus = (status) =>
    status === "Pending" ? "To Do" : status;

  return (
    <div className="app">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2>⚡ TaskFlow</h2>

        <p className="menu-title">MENU</p>

        <div
          className={`menu ${activePage === "Dashboard" ? "active" : ""}`}
          onClick={() => setActivePage("Dashboard")}
        >
          ▦ Dashboard
        </div>

        <div
          className={`menu ${activePage === "My Tasks" ? "active" : ""}`}
          onClick={() => setActivePage("My Tasks")}
        >
          ✓ My Tasks
        </div>

        <div
          className={`menu ${activePage === "Settings" ? "active" : ""}`}
          onClick={() => setActivePage("Settings")}
        >
          ⚙ Settings
        </div>

        <div className="profile">
          👤 My Profile
        </div>
      </aside>

      {/* Main Content */}
      <main className="main">

        <header>
          <div>
            <h1>{activePage}</h1>

            <p>
              {activePage === "Settings"
                ? "Customize your TaskFlow experience."
                : "Manage your tasks and stay productive."}
            </p>
          </div>

          <span className="user">
            👋 Welcome!
          </span>
        </header>

        {/* Settings Page */}
        {activePage === "Settings" ? (

          <section className="tasks">
            <h2>Appearance Settings</h2>

            <div className="theme-settings">
              <h3>Choose Your Theme</h3>

              <p>Select the appearance you prefer.</p>

              <select
                className="theme-select"
                value={theme}
                onChange={e => setTheme(e.target.value)}
              >
                <option value="dark">Dark Theme</option>
                <option value="light">Light Theme</option>
                <option value="midnight">Midnight Blue Theme</option>
              </select>

              <p>Theme changes are saved automatically.</p>
            </div>
          </section>

        ) : (

          <>
            {/* Dashboard Statistics */}
            {activePage === "Dashboard" && (

              <section className="stats">

                <div className="stat">
                  <p>Total Tasks</p>
                  <h2>{tasks.length}</h2>
                </div>

                <div className="stat">
                  <p>To Do</p>
                  <h2>
                    {tasks.filter(t => t.status === "Pending").length}
                  </h2>
                </div>

                <div className="stat">
                  <p>In Progress</p>
                  <h2>
                    {tasks.filter(t => t.status === "In Progress").length}
                  </h2>
                </div>

                <div className="stat">
                  <p>Completed</p>
                  <h2>
                    {tasks.filter(t => t.status === "Completed").length}
                  </h2>
                </div>

              </section>
            )}

            {/* Tasks Section */}
            <section className="tasks">

              <h2>My Tasks</h2>

              {/* Add Task Form */}
              <div className="add-task">

                <input
                  type="text"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="Enter task title..."
                />

                <input
                  type="text"
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="Enter task description..."
                />

                <select
                  value={priority}
                  onChange={e => setPriority(e.target.value)}
                >
                  <option value="">Select Priority</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>

                <button onClick={addTask}>
                  + Add Task
                </button>

              </div>

              {/* Search and Filters */}
              <div className="task-controls">

                <div className="task-search">
                  <input
                    type="text"
                    placeholder="Search tasks..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                  />
                </div>

                <div className="task-filters">
                  <select
                    value={statusFilter}
                    onChange={e => setStatusFilter(e.target.value)}
                  >
                    <option value="All">All Statuses</option>
                    <option value="Pending">To Do</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>

                <div className="task-filters">
                  <select
                    value={priorityFilter}
                    onChange={e => setPriorityFilter(e.target.value)}
                  >
                    <option value="All">All Priorities</option>
                    <option value="High">High Priority</option>
                    <option value="Medium">Medium Priority</option>
                    <option value="Low">Low Priority</option>
                  </select>
                </div>

              </div>

              {/* Task List */}
              <div className="task-list">

                {loading ? (

                  <p>Loading tasks...</p>

                ) : filteredTasks.length === 0 ? (

                  <p>No matching tasks found.</p>

                ) : (

                  filteredTasks.map(task => (

                    <div className="task" key={task._id}>

                      {editingTask?._id === task._id ? (

                        <div className="edit-form">

                          <h3>Edit Task</h3>

                          <input
                            type="text"
                            value={editingTask.title}
                            onChange={e =>
                              setEditingTask({
                                ...editingTask,
                                title: e.target.value
                              })
                            }
                            placeholder="Task title"
                          />

                          <input
                            type="text"
                            value={editingTask.description}
                            onChange={e =>
                              setEditingTask({
                                ...editingTask,
                                description: e.target.value
                              })
                            }
                            placeholder="Task description"
                          />

                          <select
                            value={editingTask.priority}
                            onChange={e =>
                              setEditingTask({
                                ...editingTask,
                                priority: e.target.value
                              })
                            }
                          >
                            <option value="">Select Priority</option>
                            <option value="High">High</option>
                            <option value="Medium">Medium</option>
                            <option value="Low">Low</option>
                          </select>

                          <select
                            value={editingTask.status}
                            onChange={e =>
                              setEditingTask({
                                ...editingTask,
                                status: e.target.value
                              })
                            }
                          >
                            <option value="Pending">To Do</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                          </select>

                          <button onClick={saveEdit}>
                            Save Changes
                          </button>

                          <button onClick={cancelEdit}>
                            Cancel
                          </button>

                        </div>

                      ) : (

                        <>
                          <div>
                            <h3>{task.title}</h3>

                            <p>
                              {task.description || "No description added"}
                            </p>

                            {task.priority && (
                              <span className={`priority ${task.priority.toLowerCase()}`}>
                                {task.priority} Priority
                              </span>
                            )}
                          </div>

                          <select
                            value={getStatus(task.status)}
                            onChange={e =>
                              updateStatus(task._id, e.target.value)
                            }
                          >
                            <option>To Do</option>
                            <option>In Progress</option>
                            <option>Completed</option>
                          </select>

                          <button
                            onClick={() => startEdit(task)}
                          >
                            Edit
                          </button>

                          <button
                            className="delete"
                            onClick={() => deleteTask(task._id)}
                          >
                            Delete
                          </button>
                        </>

                      )}

                    </div>

                  ))

                )}

              </div>
            </section>
          </>
        )}

      </main>
    </div>
  );
}

export default App;
