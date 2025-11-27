import { useState } from 'react';

function TodoInput({ onAdd }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text);
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '10px' }}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new todo"
        style={{ padding: '5px', marginRight: '5px' }}
      />
      <button type="submit">Add</button>
    </form>
  );
}

function TodoList({ todos }) {
  return (
    <ul style={{ listStyleType: 'none', padding: 0 }}>
      {todos.map((todo, index) => (
        <li key={index} style={{ padding: '5px', borderBottom: '1px solid #eee' }}>
          {todo}
        </li>
      ))}
    </ul>
  );
}

function TodoApp() {
  const [todos, setTodos] = useState([]);

  const handleAddTodo = (newTodo) => {
    setTodos([...todos, newTodo]);
  };

  return (
    <div style={{ margin: '10px 0', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }}>
      <h3>Todo List</h3>
      <TodoInput onAdd={handleAddTodo} />
      <TodoList todos={todos} />
    </div>
  );
}

export default TodoApp;
