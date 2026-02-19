import { describe, it, expect } from 'vitest'
import { UPDATE_TODO, updateTodo } from './todos'

describe('updateTodo action creator', () => {
  it('should return an object with type UPDATE_TODO', () => {
    const todo = { id: 1, text: 'Test todo', priority: 2 }
    const action = updateTodo(todo)

    expect(action.type).toBe(UPDATE_TODO)
  })

  it('should return an object with the updated todo item in payload', () => {
    const todo = { id: 1, text: 'Test todo', priority: 2 }
    const action = updateTodo(todo)

    expect(action.payload).toEqual(todo)
  })

  it('should contain all todo properties in the payload', () => {
    const todo = {
      id: 5,
      text: 'Updated task description',
      priority: 1
    }
    const action = updateTodo(todo)

    expect(action.payload.id).toBe(5)
    expect(action.payload.text).toBe('Updated task description')
    expect(action.payload.priority).toBe(1)
  })

  it('should handle todos with only required fields', () => {
    const todo = { id: 1, text: 'Simple todo' }
    const action = updateTodo(todo)

    expect(action.type).toBe(UPDATE_TODO)
    expect(action.payload).toEqual(todo)
  })

  it('should export UPDATE_TODO action type constant', () => {
    expect(UPDATE_TODO).toBe('UPDATE_TODO')
  })
})
