import React from 'react'
import axios from 'axios'
const UserAdd = () => {
    const user = {
        name: '',
        email: ''
    }
    const handleUser = async (e) => {
        e.preventDefault()
        const name = e.target.name.value
        const email = e.target.email.value
        user.name = name
        user.email = email  
        try {
            const response = await axios.post('http://localhost:8050/users', user)
            console.log(response.data)
        } catch (error) {
            console.error('Error adding user:', error)
        }
    }
  return (
    <div>
      <form onSubmit={handleUser}>
        <div>
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" name="name" />
        </div>
        <div>
          <label htmlFor="email">E-Mail:</label>
          <input type="email" id="email" name="email" />
        </div>
        <button type="submit">Add User</button>
      </form>
    </div>
  )
}

export default UserAdd
