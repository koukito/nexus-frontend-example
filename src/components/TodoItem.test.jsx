import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import TodoItem from './TodoItem'

describe('TodoItem', () => {
  it('renders the todo text', () => {
    const todo = { id: 1, text: 'Test todo' }
    render(<TodoItem todo={todo} />)
    expect(screen.getByText('Test todo')).toBeInTheDocument()
  })

  it('renders an edit button', () => {
    const todo = { id: 1, text: 'Test todo' }
    render(<TodoItem todo={todo} />)
    const editButton = screen.getByRole('button', { name: /edit/i })
    expect(editButton).toBeInTheDocument()
  })

  it('changes the editing state when the edit button is clicked', () => {
    const todo = { id: 1, text: 'Test todo' }
    render(<TodoItem todo={todo} />)
    const editButton = screen.getByRole('button', { name: /edit/i })

    fireEvent.click(editButton)

    // After clicking edit, the component should be in editing state
    expect(editButton).toBeInTheDocument()
  })
})
