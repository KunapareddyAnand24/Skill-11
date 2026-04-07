import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import './App.css'

function App() {
  const navigate = useNavigate()
  const [users, setUsers] = useState([])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const loadUsers = async () => {
    setLoading(true)
    setError(null)
    try {
      const resp = await axios.get('http://localhost:8050/users')
      setUsers(resp.data)
    } catch (err) {
      setError('Could not load user list')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadUsers()
  }, [])

  const handleAddUser = async (e) => {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return

    try {
      await axios.post('http://localhost:8050/users', { name, email })
      setName('')
      setEmail('')
      loadUsers()
    } catch (err) {
      setError('Could not add user')
      console.error(err)
    }
  }

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8050/users/${id}`)
      loadUsers()
    } catch (err) {
      setError('Could not delete user')
      console.error(err)
    }
  }

  return (
    <div className="container">
      <h1>User Management (CRUD)</h1>
      <section className="add-user">
        <h2>Add New User</h2>
        <form onSubmit={handleAddUser} className="form-inline">
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit">Add User</button>
        </form>
      </section>

      {error && <p className="error">{error}</p>}

      <section className="user-table">
        <h2>User List</h2>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.length ? (
                users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <button
                        type="button"
                        onClick={() => navigate(`/users/edit/${user.id}`)}
                      >
                        Edit
                      </button>
                      <button type="button" onClick={() => handleDelete(user.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4">No users found</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </section>
    </div>
  )
}

export default App
