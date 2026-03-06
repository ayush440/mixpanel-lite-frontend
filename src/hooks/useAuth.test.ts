import { describe, it, expect, beforeEach } from 'vitest'
import { useAuth } from './useAuth'

describe('useAuth', () => {
  beforeEach(() => {
    useAuth.getState().logout()
  })

  it('starts unauthenticated', () => {
    expect(useAuth.getState().isAuthenticated).toBe(false)
  })

  it('authenticates with correct credentials', async () => {
    await useAuth.getState().login('editor@demo.com', 'password123')
    expect(useAuth.getState().isAuthenticated).toBe(true)
    expect(useAuth.getState().user?.email).toBe('editor@demo.com')
  })

  it('fails with incorrect credentials', async () => {
    await expect(
      useAuth.getState().login('wrong@demo.com', 'password123')
    ).rejects.toThrow('Invalid email or password')
    expect(useAuth.getState().isAuthenticated).toBe(false)
  })

  it('logs out', async () => {
    await useAuth.getState().login('editor@demo.com', 'password123')
    useAuth.getState().logout()
    expect(useAuth.getState().isAuthenticated).toBe(false)
  })
})
