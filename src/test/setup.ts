import { vi, beforeEach } from 'vitest'

// Mock fetch globally for tests
global.fetch = vi.fn()

beforeEach(() => {
  vi.resetAllMocks()
})