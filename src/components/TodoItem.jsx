import { useState } from 'react'

function TodoItem({ todo }) {
  const [_editing, _setEditing] = useState(false)

  const handleEdit = () => {
    _setEditing(true)
  }

  return (
    <li>
      <span>{todo.text}</span>
      <button onClick={handleEdit}>edit</button>
    </li>
  )
}

export default TodoItem
