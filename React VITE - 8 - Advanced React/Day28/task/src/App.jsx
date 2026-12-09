
import { useState, useEffect } from "react";

const App = () => {

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

 
  const fetchUsers = async () => {

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      const data = await response.json();

      setUsers(data);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Call API when component loads
  useEffect(() => {
    fetchUsers();
  }, []);

  // Search Users
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">

      <h1>USER DETAILS</h1>

    

      <div className="search-box">

        <input
          type="text"
          placeholder="Search User..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        
       
        <button onClick={fetchUsers}>
          Refresh
        </button>
      

      </div>

     
      {loading && <h2>Loading...</h2>}

      {/* Error */}

      {error && <h2 className="error">{error}</h2>}

     

      {!loading && !error && (

        <div className="user-container">

          {filteredUsers.length > 0 ? (

            filteredUsers.map((user) => (

              <div className="card" key={user.id}>

                <h2>{user.name}</h2>

                <p><b>User ID:</b> {user.id}</p>

                <p><b>Email:</b> {user.email}</p>

                <p><b>Phone:</b> {user.phone}</p>

                <p><b>City:</b> {user.address.city}</p>

                <p><b>Company:</b> {user.company.name}</p>

              </div>

            ))

          ) : (

            <h2>No Users Found</h2>

          )}

        </div>

      )}

    </div>
  );
};

export default App;
