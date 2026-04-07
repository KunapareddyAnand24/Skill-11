import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios'
import { useParams, useNavigate } from 'react-router-dom'

const UserEdit = () => {
    const { id } = useParams()
    const [user, setUser] = useState({
        id: '',
        name: '',
        email: ''
    })
    const navigate = useNavigate()


    const loadUser = async () => {
        try {
            const response = await axios.get(`http://localhost:8050/users/${id}`)
            setUser(response.data)
        } catch (error) {
            console.error('Error fetching user:', error)
        }
    }
    useEffect(() => {
        if (id) loadUser()
    }, [id])

    const handleUser = async (e) => {  
        e.preventDefault()
        try {
            const response = await axios.put(`http://localhost:8050/users/${id}`, user)
            console.log(response.data)
            navigate('/users')
        } catch (error) {
            console.error('Error updating user:', error)
        }   
    }

  return (
    <div>
      <form onSubmit={handleUser}>
        <div>
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" value={user.name} onChange={(e) => setUser({...user, name: e.target.value})} />
        </div>
        <div>
          <label htmlFor="email">E-Mail:</label>
          <input type="email" id="email" value={user.email} onChange={(e) => setUser({...user, email: e.target.value})} />
        </div>
        <button type="submit">Update User</button>
      </form>
    </div>
  )
}

export default UserEdit;
