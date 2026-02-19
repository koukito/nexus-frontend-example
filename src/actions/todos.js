/**
 * Action type for updating a todo item
 */
export const UPDATE_TODO = 'UPDATE_TODO'

/**
 * Action creator for updating a todo item
 * @param {Object} todo - The updated todo item
 * @param {number} todo.id - The ID of the todo item
 * @param {string} todo.text - The text of the todo item
 * @param {number} [todo.priority] - The priority of the todo item
 * @returns {Object} Action object with type UPDATE_TODO and payload
 */
export const updateTodo = (todo) => {
  return {
    type: UPDATE_TODO,
    payload: todo
  }
}
