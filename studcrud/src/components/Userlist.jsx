import axios from 'axios'
import { useState, useEffect } from 'react'

const Userslist = () => {

    const [users, setUsers] = useState([])

    useEffect(() => {
        loadUsers()
    }, [])

    const loadUsers = async () => {
        try {
            const response = await axios.get('http://localhost:8050/users')
            setUsers(response.data)
        } catch (error) {
            console.error("Error fetching users:", error)
        }
    }

    return (
        <div>
            <h2>Users</h2>
            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                    </tr>
                </thead>
                <tbody>
                    {users.length > 0 ? (
                        users.map(user => (
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="3">No Users Found</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    )
}

export default Userslist;