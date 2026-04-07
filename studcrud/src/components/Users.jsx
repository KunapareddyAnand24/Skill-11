import axios from "axios";
import { useEffect, useState } from "react";

const Users = () => {

  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then(res => {
        setUsers(res.data);
      })
      .catch(err => {
        console.log(err);
      });
  }, []);

  return (
    <div>
      <h2>User List</h2>

      {users.map(user => (
        <div key={user.id}>
          <p>{user.name}</p>
        </div>
      ))}

      <h2>Username</h2>
        {users.map(user => (
          <div key={user.id}>
            <p>{user.username}</p>
          </div>
        ))} 
        <h2>Email</h2> 
        {users.map(user => (
          <div key={user.id}>
            <p>{user.email}</p>
          </div>
        ))}
        <h2>Phone</h2>                  
        {users.map(user => (  
            <div key={user.id}>
              <p>{user.phone}</p>
            </div>
        ))}
        <h2>Website</h2>
        {users.map(user => (
          <div key={user.id}>
            <p>{user.website}</p>
          </div>
        ))}     
            

    </div>
  );
};

export default Users;