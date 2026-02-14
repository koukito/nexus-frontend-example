
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [newTodo, setNewTodo] = useState('')

  useEffect(() => {
    fetch('http://localhost:3001/api/todos')
      .then(res => res.json())
      .then(data => setTodos(data))
      .catch(err => console.error("Failed to fetch todos:", err))
  }, [])

  const addTodo = (e) => {
    e.preventDefault()
    if (!newTodo.trim()) return

    fetch('http://localhost:3001/api/todos', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ text: newTodo })
    })
    .then(res => res.json())
    .then(todo => {
      setTodos([...todos, todo])
      setNewTodo('')
    })
    .catch(err => console.error("Failed to add todo:", err))
  }

  const deleteTodo = (id) => {
    fetch(`http://localhost:3001/api/todos/${id}`, {
      method: 'DELETE'
    })
    .then(res => {
      if (res.ok) {
        setTodos(todos.filter(todo => todo.id !== id))
      } else {
        console.error("Failed to delete todo")
      }
    })
    .catch(err => console.error("Failed to delete todo:", err))
  }

  return (
    <div className="app">
      <h1>Example Todo List</h1>
      <form onSubmit={addTodo}>
        <input 
          type="text" 
          value={newTodo} 
          onChange={(e) => setNewTodo(e.target.value)} 
          placeholder="New todo item"
        />
        <button type="submit">Add</button>
      </form>
      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            <span>{todo.text}</span>
            <button
              onClick={() => deleteTodo(todo.id)}
              className="delete-btn"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
