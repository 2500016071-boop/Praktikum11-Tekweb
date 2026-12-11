import { useState } from 'react';

function TodoForm({ onAddTodo }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() === '') {
      alert('Tugas tidak boleh kosong!');
      return;
    }
    onAddTodo(text.trim());
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Tulis rencana atau tugas baru..."
        className="todo-input"
      />
      <button type="submit" className="btn-add">
        <span>+</span>
        <span>Tambah</span>
      </button>
    </form>
  );
}

export default TodoForm;