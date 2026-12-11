import TodoItem from './TodoItem';

function TodoList({ todos, onToggle, onDelete }) {
  // Conditional Rendering 2: Tampilan kosong yang rapi
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon">✨</span>
        <p className="empty-title">Belum ada tugas</p>
        <p className="empty-desc">Tambahkan tugas baru di atas untuk mulai produktif.</p>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default TodoList;