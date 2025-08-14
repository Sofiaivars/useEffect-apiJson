import { useState, useEffect } from "react";
import "./App.css";
export default function UserSearch() {
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState("");
  const [filteredUsers, setFilteredUsers] = useState([]);

  //Con array vacio p hacer llamada a API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error("Error al cargar usuarios:", err));
  }, []);
  //Para cambiar query o users
  // [] ⇒ solo una vez, cuando el componente se monta.
  // fetch ⇒ trae datos asíncronos.
  // .then(res.json()) ⇒ parsea la respuesta a objeto/array.
  // .then(data => setUsers(data)) ⇒ actualiza estado → dispara re-render.

  useEffect(() => {
    const results = users.filter((user) =>
      user.name.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredUsers(results);
  }, [query, users]);
  //Aca la dependencia es query o users seteado
  return (
    <>
      <div className="p-5 max-w-lg mx-auto bg-white rounded-xl shadow-lg">
        <h1 className="text-2xl font-bold mb-4 text-gray-800">
          Buscador de usuarios
        </h1>
        <input
          type="text"
          placeholder="Escribe un nombre.."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <ul>
          {filteredUsers.map((user) => (
            <li key={user.id}>
              {user.name},{user.email}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
