import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Todo.css';

interface TodoItem {
  id: number;
  text: string;
  completed: boolean;
}

function Todo() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [todos, setTodos] = useState<TodoItem[]>([
    { id: 1, text: '完成项目需求文档', completed: false },
    { id: 2, text: '设计数据库架构', completed: true },
    { id: 3, text: '实现用户认证模块', completed: false },
  ]);
  const [newTodo, setNewTodo] = useState('');

  useEffect(() => {
    // 检查登录状态
    const token = localStorage.getItem('authToken');
    const storedUsername = localStorage.getItem('username');

    if (!token) {
      navigate('/login');
      return;
    }

    if (storedUsername) {
      setUsername(storedUsername);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('username');
    navigate('/login');
  };

  const handleAddTodo = () => {
    if (!newTodo.trim()) return;

    const newItem: TodoItem = {
      id: Date.now(),
      text: newTodo.trim(),
      completed: false,
    };

    setTodos([...todos, newItem]);
    setNewTodo('');
  };

  const handleToggleTodo = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const handleDeleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAddTodo();
    }
  };

  return (
    <div className="todo-container">
      <div className="todo-box">
        <header className="todo-header">
          <h1>待办事项</h1>
          <div className="user-info">
            <span>欢迎，{username}</span>
            <button onClick={handleLogout} className="logout-button">
              退出登录
            </button>
          </div>
        </header>

        <div className="todo-input-section">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="添加新的待办事项..."
            className="todo-input"
          />
          <button onClick={handleAddTodo} className="add-button">
            添加
          </button>
        </div>

        <div className="todo-stats">
          <span>总计: {todos.length} 项</span>
          <span>已完成: {todos.filter(t => t.completed).length} 项</span>
          <span>未完成: {todos.filter(t => !t.completed).length} 项</span>
        </div>

        <ul className="todo-list">
          {todos.length === 0 ? (
            <li className="empty-state">暂无待办事项</li>
          ) : (
            todos.map((todo) => (
              <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                <label className="todo-label">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => handleToggleTodo(todo.id)}
                    className="todo-checkbox"
                  />
                  <span className="todo-text">{todo.text}</span>
                </label>
                <button
                  onClick={() => handleDeleteTodo(todo.id)}
                  className="delete-button"
                  aria-label="删除"
                >
                  ×
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}

export default Todo;
