import { useEffect, useState } from "react";

import { useContext } from "react";
import { AppContext } from "../../Context/AppContext";

import { Link } from "react-router-dom";


export default function ListTodos() {

  const { user, token } = useContext(AppContext);

  const [todos, setTodos] = useState([]);

  async function getTodos() {
    const res = await fetch("/api/todos/byuser/list", {
      method: "get",
      headers: {
        Authorization: `Bearer ${token}`,
      }
    });

    const data = await res.json();
    console.log("data todos:");
    console.log(data);

    if (res.ok) {
      setTodos(data);
    }
  }

  async function handleDelete(e,index,todo) {
    e.preventDefault();

    const userConfirmed = window.confirm(
      "Are you sure you want to delete this todo task?"
    );

    if (userConfirmed) {    

      // check if user owns the post
      if (user && user.id === todo.user_id) {
        const res = await fetch(`/api/todos/${todo.id}`, {
          method: "delete",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        //console.log(data); //message:the todo was deleted

        if (res.ok) {
          getTodos();
        }

      }
    }
  }
   
  useEffect(() => {
    // read the todos once at startup
    getTodos();
  }, []); // empty array, so run is done once at startup
 
  if (!user) {
    return <div>Loading...</div>; // or some other loading indicator
  } else {
    return (
    <>
      <h1 className="title">Todo list</h1>
      <div className="h-full w-full>">
         <table className="w-full min-w-max table-auto text-left">
          <thead>
            <tr>
              <th className="border-b border-gray-200 bg-gray-50 p-4 pt-0 pb-3 text-sm font-semibold text-gray-900">User</th>
              <th className="border-b border-gray-200 bg-gray-50 p-4 pt-0 pb-3 text-sm font-semibold text-gray-900">Priority</th>
              <th className="border-b border-gray-200 bg-gray-50 p-4 pt-0 pb-3 text-sm font-semibold text-gray-900">Title</th>
              <th className="border-b border-gray-200 bg-gray-50 p-4 pt-0 pb-3 text-sm font-semibold text-gray-900">Status</th>
              <th className="border-b border-gray-200 bg-gray-50 p-4 pt-0 pb-3 text-sm font-semibold text-gray-900">Actions</th>
              <th className="border-b border-gray-200 bg-gray-50 p-4 pr-8 pt-0 pb-3 text-sm font-semibold text-gray-900"></th>
            </tr>
          </thead>
          <tbody className="">
          {todos.length > 0 ? (
            todos.map((todo,index) => (
              <tr key={todo.id} className="border-b border-gray-200 hover:bg-gray-100">
                    <td>
                        {todo.user.name}
                    </td>
                    <td>
                        {todo.priority}
                    </td>
                    <td>
                        {todo.title}
                    </td>
                    <td>
                        {todo.completed ? "Completed" : "Not completed"}
                    </td>
                    <td className="col-span-1">
                      <Link
                        to={`/todos/update/${todo.id}`}
                        className="bg-blue-500 text-white text-sm rounded-lg px-3 py-1"
                      >
                        Update
                      </Link>
                    </td>
                    <td className="col-span-1"> 
                      <form>
                        <button className="bg-red-500 text-white text-sm rounded-lg px-3 py-1"
                          onClick={(e) => handleDelete(e,index,todo)}
                        >
                          Delete
                        </button>
                      </form>
                    </td>

                  
              </tr>
            ))
          ) : (
            <>
              <p>No todos found.</p>
            </>
          )}
          </tbody>
        </table>
        <Link
          to={`/todos/create`}
          className="bg-blue-500 text-white text-sm rounded-lg px-3 py-1"
        >
          Create
        </Link>
       </div>

    </>
  );

  }
}