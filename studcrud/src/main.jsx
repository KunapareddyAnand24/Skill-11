import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Users from './components/Users.jsx'
import Userslist from './components/Userlist.jsx'
import Hook from './components/Hook.jsx'
import UserAdd from './components/UserAdd.jsx'
import UserDelete from './components/UserDelete.jsx'
import UserEdit from './components/UserEdit.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/users" element={<App />} />
        <Route path="/users/edit/:id" element={<UserEdit />} />
        <Route path="/hook" element={<Hook />} />
      </Routes>
    </Router>
  </StrictMode>
)
