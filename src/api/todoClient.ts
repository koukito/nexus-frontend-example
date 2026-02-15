// API Client for Todo operations

export interface Subtask {
  id: number | null;
  text: string;
  complete: boolean;
  order: number;
}

export interface Todo {
  id: number;
  text: string;
  dueDate: string | null; // ISO 8601 format
  priority: 'High' | 'Medium' | 'Low';
  subtasks: Subtask[];
  createdAt?: string;
  updatedAt?: string;
}

export interface UpdateTodoRequest {
  text: string;
  dueDate: string | null; // ISO 8601 format, nullable
  priority: 'High' | 'Medium' | 'Low';
  subtasks: Subtask[];
}

export interface ApiError {
  message: string;
  status: number;
}

const API_BASE_URL = 'http://localhost:3001/api';

export class TodoApiClient {
  /**
   * Updates an existing Todo item
   * @param todoId - The ID of the todo to update
   * @param updateData - The updated todo data
   * @returns Promise<Todo> - The updated todo item
   * @throws ApiError - When the request fails
   */
  static async updateTodo(todoId: number, updateData: UpdateTodoRequest): Promise<Todo> {
    try {
      const response = await fetch(`${API_BASE_URL}/todos/${todoId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updateData),
      });

      if (!response.ok) {
        const errorText = await response.text();
        let errorMessage: string;

        try {
          const errorJson = JSON.parse(errorText);
          errorMessage = errorJson.message || errorJson.error || 'Unknown error occurred';
        } catch {
          errorMessage = errorText || `HTTP ${response.status}: ${response.statusText}`;
        }

        throw new ApiError(errorMessage, response.status);
      }

      const updatedTodo = await response.json();

      // Validate that we received a valid Todo object
      if (!updatedTodo || typeof updatedTodo.id !== 'number') {
        throw new ApiError('Invalid response format from server', 500);
      }

      return updatedTodo as Todo;
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }

      // Handle network errors or other unexpected errors
      if (error instanceof TypeError && error.message.includes('fetch')) {
        throw new ApiError('Network error: Unable to connect to server', 0);
      }

      throw new ApiError('An unexpected error occurred', 500);
    }
  }

  /**
   * Retrieves all Todo items
   * @returns Promise<Todo[]> - Array of todo items
   * @throws ApiError - When the request fails
   */
  static async getTodos(): Promise<Todo[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/todos`);

      if (!response.ok) {
        const errorText = await response.text();
        throw new ApiError(errorText || `HTTP ${response.status}: ${response.statusText}`, response.status);
      }

      return await response.json();
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }

      if (error instanceof TypeError && error.message.includes('fetch')) {
        throw new ApiError('Network error: Unable to connect to server', 0);
      }

      throw new ApiError('An unexpected error occurred', 500);
    }
  }

  /**
   * Creates a new Todo item
   * @param text - The text content of the todo
   * @returns Promise<Todo> - The created todo item
   * @throws ApiError - When the request fails
   */
  static async createTodo(text: string): Promise<Todo> {
    try {
      const response = await fetch(`${API_BASE_URL}/todos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new ApiError(errorText || `HTTP ${response.status}: ${response.statusText}`, response.status);
      }

      return await response.json();
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }

      if (error instanceof TypeError && error.message.includes('fetch')) {
        throw new ApiError('Network error: Unable to connect to server', 0);
      }

      throw new ApiError('An unexpected error occurred', 500);
    }
  }
}

// Create a custom error class for API errors
export class ApiError extends Error {
  public status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}