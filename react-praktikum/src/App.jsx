import { useState } from 'react';
import './App.css';
import TodoForm from './TodoForm';
import TodoList from './TodoList';

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Menyelesaikan Praktikum 11 React', completed: false, createdAt: '17:00' },
    { id: 2, text: 'Memahami konsep Props dan State', completed: true, createdAt: '16:45' }
  ]);
  const [filter, setFilter] = useState('semua');

  const addTodo = (text) => {
    const now = new Date();
    const timeString = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
      createdAt: timeString
    };
    setTodos((prev) => [newTodo, ...prev]);
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  };

  const totalTodos = todos.length;
  const completedTodos = todos.filter((todo) => todo.completed).length;
  const activeTodos = totalTodos - completedTodos;
  const progressPercent = totalTodos === 0 ? 0 : Math.round((completedTodos / totalTodos) * 100);

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'aktif') return !todo.completed;
    if (filter === 'selesai') return todo.completed;
    return true;
  });

  const today = new Date().toLocaleDateString('id-ID', {
    weekday: 'short',
    day: 'numeric',
    month: 'short'
  });

  return (
    <div className="app-wrapper">
      <div className="todo-card">
        <header className="app-header">
          <div>
            <span className="app-subtitle">Workspace • ReactJS</span>
            <h1 className="app-title">Focus Tasks</h1>
          </div>
          <span className="date-pill">{today}</span>
        </header>

        {/* Statistik & Progress Bar */}
        <div className="stats-panel">
          <div className="stats-top">
            <div className="stats-numbers">
              <span>Total: <strong>{totalTodos}</strong></span>
              <span>Selesai: <strong>{completedTodos}</strong></span>
            </div>
            <span className="percent-badge">{progressPercent}%</span>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <TodoForm onAddTodo={addTodo} />

        {/* Toolbar Filter + Tombol Bersihkan */}
        <div className="toolbar">
          <div className="filter-group">
            <button
              onClick={() => setFilter('semua')}
              className={`filter-btn ${filter === 'semua' ? 'active' : ''}`}
            >
              Semua <span className="count-pill">{totalTodos}</span>
            </button>
            <button
              onClick={() => setFilter('aktif')}
              className={`filter-btn ${filter === 'aktif' ? 'active' : ''}`}
            >
              Aktif <span className="count-pill">{activeTodos}</span>
            </button>
            <button
              onClick={() => setFilter('selesai')}
              className={`filter-btn ${filter === 'selesai' ? 'active' : ''}`}
            >
              Selesai <span className="count-pill">{completedTodos}</span>
            </button>
          </div>

          {completedTodos > 0 && (
            <button onClick={clearCompleted} className="btn-clear">
              Hapus Selesai
            </button>
          )}
        </div>

        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />
      </div>
    </div>
  );
}

export default App;