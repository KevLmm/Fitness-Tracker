import { Routes, Route } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Dashboard from './pages/Dashboard'
import './App.css'
import Home from './pages/Home'
import SignUp from './pages/SignUp'
import Login from './pages/Login'
import PlanGenerator from './pages/PlanGenerator'
import ChangeGoal from './pages/ChangeGoal'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path ="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route 
        path ="/dashboard"
        element ={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/plan"
        element={
          <ProtectedRoute>
            <PlanGenerator />
          </ProtectedRoute>
        }
      />

      <Route
        path="/goal"
        element={
          <ProtectedRoute>
            <ChangeGoal />
          </ProtectedRoute>
        }
      />
    </Routes>

  )
}

export default App