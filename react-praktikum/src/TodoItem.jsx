function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-left" onClick={() => onToggle(todo.id)}>
        {/* Custom Checkbox */}
        <div className={`custom-check ${todo.completed ? 'checked' : ''}`}>
          {todo.completed && (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
        </div>

        <div className="todo-content">
          {/* Conditional Rendering 1: Coret teks jika selesai */}
          <span className={`todo-text ${todo.completed ? 'done' : ''}`}>
            {todo.text}
          </span>
          {todo.createdAt && (
            <span className="todo-time">Ditambahkan pukul {todo.createdAt}</span>
          )}
        </div>
      </div>

      <button
        onClick={() => onDelete(todo.id)}
        className="btn-delete"
        title="Hapus tugas"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="3 6 5 6 21 6" />
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        </svg>
      </button>
    </li>
  );
}

export default TodoItem;