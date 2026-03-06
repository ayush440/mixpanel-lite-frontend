import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

const Login = () => {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const { login, signup } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      if (isLogin) {
        await login(email, password)
      } else {
        await signup(email, password)
      }
      navigate('/dashboard')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-b from-[#f8f6fb] to-[#f1eefe] px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-semibold text-gray-900">
            {isLogin ? 'Sign in to Mixpanel' : 'Create your account'}
          </h1>
          <p className="text-sm text-gray-500 mt-2 leading-relaxed">
            {isLogin 
              ? 'Enter your details below to access your dashboard.' 
              : 'Join us today and start tracking your analytics.'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-full border border-gray-200
              text-gray-900 placeholder-gray-400
              focus:ring-2 focus:ring-[#7C6BF2]
              focus:border-transparent outline-none transition"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-full border border-gray-200
              text-gray-900 placeholder-gray-400
              focus:ring-2 focus:ring-[#7C6BF2]
              focus:border-transparent outline-none transition"
            />
          </div>

          {error && (
            <p className="text-sm text-red-500">{error}</p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#7C6BF2] text-white py-3 rounded-full
            font-semibold hover:bg-[#6a5be8]
            transition disabled:opacity-60"
          >
            {isLoading 
              ? (isLogin ? 'Signing in…' : 'Creating account…') 
              : (isLogin ? 'Sign In' : 'Sign Up')}
          </button>
        </form>

        {/* Toggle */}
        <div className="mt-6 text-center">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-sm text-[#7C6BF2] font-medium hover:underline"
          >
            {isLogin ? "Don't have an account? Sign Up" : 'Already have an account? Sign In'}
          </button>
        </div>

        {/* Demo Credentials */}
        {isLogin && (
          <div className="mt-8 text-center text-xs text-gray-500 border-t border-gray-200 pt-6">
            <p className="mb-1">Test with any email/password or use:</p>
            <p>
              Email:{' '}
              <span className="text-gray-900 font-medium">
                editor@demo.com
              </span>
            </p>
            <p>
              Password:{' '}
              <span className="text-gray-900 font-medium">
                password123
              </span>
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Login
