import { describe, it, expect, vi, beforeEach } from 'vitest'
import { TodoApiClient, ApiError, UpdateTodoRequest, Todo } from './todoClient'

// Mock fetch
const mockFetch = vi.fn()
global.fetch = mockFetch

describe('TodoApiClient', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  describe('updateTodo', () => {
    const todoId = 123
    const mockUpdateRequest: UpdateTodoRequest = {
      text: 'Updated todo text',
      dueDate: '2023-11-15T10:00:00Z',
      priority: 'High',
      subtasks: [
        {
          id: 1,
          text: 'Updated subtask text',
          complete: true,
          order: 1
        },
        {
          id: null,
          text: 'New subtask text',
          complete: false,
          order: 2
        }
      ]
    }

    const mockTodoResponse: Todo = {
      id: 123,
      text: 'Updated todo text',
      dueDate: '2023-11-15T10:00:00Z',
      priority: 'High',
      subtasks: [
        {
          id: 1,
          text: 'Updated subtask text',
          complete: true,
          order: 1
        },
        {
          id: 2,
          text: 'New subtask text',
          complete: false,
          order: 2
        }
      ]
    }

    it('should successfully update a todo item', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockTodoResponse,
      })

      const result = await TodoApiClient.updateTodo(todoId, mockUpdateRequest)

      expect(mockFetch).toHaveBeenCalledWith(
        'http://localhost:3001/api/todos/123',
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(mockUpdateRequest),
        }
      )
      expect(result).toEqual(mockTodoResponse)
    })

    it('should handle HTTP 400 Bad Request error', async () => {
      const errorMessage = 'Invalid request data'
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 400,
        statusText: 'Bad Request',
        text: async () => JSON.stringify({ message: errorMessage }),
      })

      await expect(TodoApiClient.updateTodo(todoId, mockUpdateRequest))
        .rejects.toThrow(new ApiError(errorMessage, 400))
    })

    it('should handle HTTP 404 Not Found error', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 404,
        statusText: 'Not Found',
        text: async () => 'Todo item not found',
      })

      await expect(TodoApiClient.updateTodo(todoId, mockUpdateRequest))
        .rejects.toThrow(new ApiError('Todo item not found', 404))
    })

    it('should handle HTTP 500 Internal Server Error', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 500,
        statusText: 'Internal Server Error',
        text: async () => '',
      })

      await expect(TodoApiClient.updateTodo(todoId, mockUpdateRequest))
        .rejects.toThrow(new ApiError('HTTP 500: Internal Server Error', 500))
    })

    it('should handle malformed JSON error response', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 400,
        statusText: 'Bad Request',
        text: async () => 'Invalid JSON response',
      })

      await expect(TodoApiClient.updateTodo(todoId, mockUpdateRequest))
        .rejects.toThrow(new ApiError('Invalid JSON response', 400))
    })

    it('should handle network errors', async () => {
      mockFetch.mockRejectedValueOnce(new TypeError('fetch failed'))

      await expect(TodoApiClient.updateTodo(todoId, mockUpdateRequest))
        .rejects.toThrow(new ApiError('Network error: Unable to connect to server', 0))
    })

    it('should handle invalid response format', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ invalidResponse: 'no id field' }),
      })

      await expect(TodoApiClient.updateTodo(todoId, mockUpdateRequest))
        .rejects.toThrow(new ApiError('Invalid response format from server', 500))
    })

    it('should handle unexpected errors', async () => {
      mockFetch.mockRejectedValueOnce(new Error('Unexpected error'))

      await expect(TodoApiClient.updateTodo(todoId, mockUpdateRequest))
        .rejects.toThrow(new ApiError('An unexpected error occurred', 500))
    })

    it('should properly serialize the request body', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockTodoResponse,
      })

      await TodoApiClient.updateTodo(todoId, mockUpdateRequest)

      const requestBody = mockFetch.mock.calls[0][1].body
      expect(JSON.parse(requestBody)).toEqual(mockUpdateRequest)
    })
  })

  describe('getTodos', () => {
    const mockTodos: Todo[] = [
      {
        id: 1,
        text: 'Test todo 1',
        dueDate: null,
        priority: 'Medium',
        subtasks: []
      },
      {
        id: 2,
        text: 'Test todo 2',
        dueDate: '2023-12-01T10:00:00Z',
        priority: 'High',
        subtasks: [
          {
            id: 1,
            text: 'Subtask 1',
            complete: false,
            order: 1
          }
        ]
      }
    ]

    it('should successfully retrieve todos', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockTodos,
      })

      const result = await TodoApiClient.getTodos()

      expect(mockFetch).toHaveBeenCalledWith('http://localhost:3001/api/todos')
      expect(result).toEqual(mockTodos)
    })

    it('should handle errors when retrieving todos', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 500,
        statusText: 'Internal Server Error',
        text: async () => 'Server error',
      })

      await expect(TodoApiClient.getTodos())
        .rejects.toThrow(new ApiError('Server error', 500))
    })
  })

  describe('createTodo', () => {
    const mockTodoResponse: Todo = {
      id: 123,
      text: 'New todo item',
      dueDate: null,
      priority: 'Medium',
      subtasks: []
    }

    it('should successfully create a todo', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockTodoResponse,
      })

      const result = await TodoApiClient.createTodo('New todo item')

      expect(mockFetch).toHaveBeenCalledWith(
        'http://localhost:3001/api/todos',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ text: 'New todo item' }),
        }
      )
      expect(result).toEqual(mockTodoResponse)
    })

    it('should handle errors when creating a todo', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 400,
        statusText: 'Bad Request',
        text: async () => 'Invalid text',
      })

      await expect(TodoApiClient.createTodo(''))
        .rejects.toThrow(new ApiError('Invalid text', 400))
    })
  })
})

describe('ApiError', () => {
  it('should create an ApiError with correct properties', () => {
    const message = 'Test error message'
    const status = 404
    const error = new ApiError(message, status)

    expect(error).toBeInstanceOf(Error)
    expect(error.name).toBe('ApiError')
    expect(error.message).toBe(message)
    expect(error.status).toBe(status)
  })
})