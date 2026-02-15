# Todo API Client

This module provides a type-safe API client for interacting with the Todo backend API.

## Usage

### Update a Todo Item

```typescript
import { TodoApiClient, UpdateTodoRequest } from './todoClient'

const updateData: UpdateTodoRequest = {
  text: 'Updated todo text',
  dueDate: '2023-11-15T10:00:00Z', // ISO 8601 format, or null
  priority: 'High', // 'High' | 'Medium' | 'Low'
  subtasks: [
    {
      id: 1, // existing subtask ID
      text: 'Updated subtask',
      complete: true,
      order: 1
    },
    {
      id: null, // null for new subtasks
      text: 'New subtask',
      complete: false,
      order: 2
    }
  ]
}

try {
  const updatedTodo = await TodoApiClient.updateTodo(123, updateData)
  console.log('Todo updated successfully:', updatedTodo)
} catch (error) {
  if (error instanceof ApiError) {
    console.error('API Error:', error.message, 'Status:', error.status)
  } else {
    console.error('Unexpected error:', error)
  }
}
```

### Other Available Methods

- `TodoApiClient.getTodos()` - Retrieve all todos
- `TodoApiClient.createTodo(text: string)` - Create a new todo
- `TodoApiClient.updateTodo(id: number, data: UpdateTodoRequest)` - Update existing todo

## Error Handling

All methods can throw `ApiError` instances with:
- `message`: Description of the error
- `status`: HTTP status code (0 for network errors)

Common status codes:
- 400: Bad Request (invalid data)
- 404: Todo not found
- 500: Server error
- 0: Network error

## TypeScript Types

The client exports all necessary TypeScript interfaces:
- `Todo` - Complete todo item structure
- `Subtask` - Subtask structure
- `UpdateTodoRequest` - Request payload for updates
- `ApiError` - Custom error class