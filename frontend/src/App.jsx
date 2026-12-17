import { useState , useEffect} from 'react'
import API from './api'
import './App.css'

function App() {
  const [page, setPage] = useState('home')
  const [isLogin, setIsLogin] = useState(true)
  const [name, setName] = useState('')
  const [userName, setUserName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')
  const [loading, setLoading] = useState(false)
  const [interviews, setInterviews] = useState([])
  const [interviewsLoading, setInterviewsLoading] = useState(false)
  const [interviewError, setInterviewError] = useState('')

  const handleAuth = async (event) => {
    event.preventDefault()
    setMessage('')
    setLoading(true)

    try {
      if (isLogin) {
        const response = await API.post('/users/login', {
          email,
          password,
        })

        const token = response.data.token
        localStorage.setItem('token', token)

        let candidateName = 'Candidate'

        try {
          const profileResponse = await API.get('/profile', {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          })

          candidateName =
            profileResponse.data.name || 'Candidate'
        } catch (profileError) {
          console.error('Profile fetch failed:', profileError)
        }

        setUserName(candidateName)
        setPage('dashboard')
        setPassword('')
      } else {
        await API.post('/users', {
          name,
          email,
          password,
          role: 'Candidate',
        })

        setIsLogin(true)
        setPassword('')
        setMessage('Registration successful! Please log in.')
        setMessageType('success')
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          error.response?.data?.error ||
          'Something went wrong. Please try again.'
      )
      setMessageType('error')
    } finally {
      setLoading(false)
    }
  }

  const openAuth = (loginMode) => {
    setIsLogin(loginMode)
    setPage('auth')
    setMessage('')
    setName('')
    setEmail('')
    setPassword('')
  }

  const logout = () => {
    localStorage.removeItem('token')
    setUserName('')
    setPage('home')
    setIsLogin(true)
    setMessage('')
    setName('')
    setEmail('')
    setPassword('')
  }

  return (
    <div className="app">
      <nav className="navbar">
        <h2
          className="logo"
          onClick={() => {
            if (page !== 'dashboard') {
              setPage('home')
              setMessage('')
            }
          }}
        >
          INTELLIhire
        </h2>

        {page === 'home' && (
          <button
            className="login-button"
            onClick={() => openAuth(true)}
          >
            Login
          </button>
        )}

        {page === 'dashboard' && (
          <button className="login-button" onClick={logout}>
            Logout
          </button>
        )}
      </nav>

      {page === 'home' ? (
        <main className="hero">
          <p className="tagline">
            AI-POWERED INTERVIEW PREPARATION
          </p>

          <h1>
            Practice smarter.
            <br />
            Interview better.
          </h1>

          <p className="description">
            Prepare for technical interviews with AI-generated
            questions, intelligent answer evaluation, and
            personalized feedback.
          </p>

          <button
            className="start-button"
            onClick={() => openAuth(false)}
          >
            Start Practicing →
          </button>

          <div className="features">
            <div className="feature-card">
              <h3>AI Questions</h3>
              <p>
                Practice with relevant technical interview
                questions.
              </p>
            </div>

            <div className="feature-card">
              <h3>Smart Evaluation</h3>
              <p>
                Get feedback on your answers and identify gaps.
              </p>
            </div>

            <div className="feature-card">
              <h3>Track Progress</h3>
              <p>
                Review your performance and improve over time.
              </p>
            </div>
          </div>
        </main>
      ) : page === 'auth' ? (
        <main className="auth-container">
          <div className="auth-card">
            <p className="tagline">WELCOME TO INTELLIHIRE</p>

            <h1>
              {isLogin ? 'Welcome back' : 'Create your account'}
            </h1>

            <p className="auth-description">
              {isLogin
                ? 'Sign in to continue your interview preparation.'
                : 'Register to start your AI-powered interview journey.'}
            </p>

            <form onSubmit={handleAuth}>
              {!isLogin && (
                <label>
                  Full name
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(event) =>
                      setName(event.target.value)
                    }
                    required
                  />
                </label>
              )}

              <label>
                Email address
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
                  required
                />
              </label>

              <label>
                Password
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) =>
                    setPassword(event.target.value)
                  }
                  required
                />
              </label>

              {message && (
                <p
                  className={`auth-message ${messageType}`}
                  role="status"
                >
                  {message}
                </p>
              )}

              <button
                type="submit"
                className="start-button auth-submit"
                disabled={loading}
              >
                {loading
                  ? 'Please wait...'
                  : isLogin
                    ? 'Login'
                    : 'Create account'}
              </button>
            </form>

            <p className="auth-switch">
              {isLogin
                ? "Don't have an account?"
                : 'Already have an account?'}{' '}
              <button
                type="button"
                className="text-button"
                onClick={() => openAuth(!isLogin)}
              >
                {isLogin ? 'Register' : 'Login'}
              </button>
            </p>

            <button
              className="back-button"
              onClick={() => {
                setPage('home')
                setMessage('')
              }}
            >
              ← Back to home
            </button>
          </div>
        </main>
      ) : (
        <main className="hero">
          <p className="tagline">YOUR LEARNING SPACE</p>

          <h1>
            Welcome, {userName || 'Candidate'}!
          </h1>

          <p className="description">
            Ready to improve your technical interview skills?
            Start practicing and review your performance.
          </p>

          <div className="features">
            <div className="feature-card">
              <h3>Start Interview</h3>
              <p>
                Begin a technical interview and practice answering
                questions.
              </p>
              <button
                className="start-button"
                onClick={() =>
                  setMessage(
                    'Interview practice will be connected in the next step.'
                  )
                }
              >
                Start Practicing →
              </button>
            </div>

            <div className="feature-card">
              <h3>My Attempts</h3>
              <p>
                Review your previous interview attempts.
              </p>
              <button
                className="start-button"
                onClick={() =>
                  setMessage(
                    'Your interview history will be connected in the next step.'
                  )
                }
              >
                View Attempts
              </button>
            </div>

            <div className="feature-card">
              <h3>My Performance</h3>
              <p>
                Check your scores and AI-generated feedback.
              </p>
              <button
                className="start-button"
                onClick={() =>
                  setMessage(
                    'Your performance report will be connected in the next step.'
                  )
                }
              >
                View Performance
              </button>
            </div>
          </div>

          {message && (
            <p className="auth-message success" role="status">
              {message}
            </p>
          )}
        </main>
      )}
    </div>
  )
}

export default App
