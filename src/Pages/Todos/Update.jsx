import { useContext, useEffect, useState } from "react";
import { AppContext } from "../../Context/AppContext";
import { useNavigate, useParams } from "react-router-dom";

export default function UpdateTodo() {
  const { id } = useParams(); // get id from the URL
  const navigate = useNavigate();
  const { token, user } = useContext(AppContext);
  const [formData, setFormData] = useState({
    title: "",
    body: "",
  });

  const [errors, setErrors] = useState({});

  async function getTodo() {

    const res = await fetch(`/api/todos/${id}`, {
      method: "get",
      headers: {
        Authorization: `Bearer ${token}`,
     }
   });

    const data = await res.json();

    if (res.ok) {
      // prevent update if not owner of the todo
      //if (data.todo.user_id !== user.id) {
      //  navigate("/");
      //}

      console.log("data:");
      console.log(data);

      setFormData({
        title: data.title,
        description: data.description,
        priority: data.priority,
        completed: data.completed,
      });
    }
  }

  async function handleUpdate(e) {
    e.preventDefault();

    console.log("formData to update:");
    console.log(formData);


    const res = await fetch(`/api/todos/${id}`, {
      method: "put",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    console.log(data);

    if (data.errors) {
      setErrors(data.errors);
    } else {
      navigate(`/listtodos`);
    }
  }

  // call once at mounting
  useEffect(() => {
    getTodo();
  }, []);

  return (
    <>
      <h1 className="title">Update your todo task</h1>

      <form onSubmit={handleUpdate} className="w-1/2 mx-auto space-y-6">
        <div>
          <input
            type="text"
            placeholder="Todo task title"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
          />
          {errors.title && <p className="error">{errors.title[0]}</p>}
        </div>

        <div>
          <textarea
            rows="6"
            placeholder="Todo task description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          ></textarea>
          {errors.description && <p className="error">{errors.description[0]}</p>}
        </div>

        <div>
          <label>Priority:
          <select
            value={formData.priority}
            onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
          >
            <option value={1}>1 Critical</option>
            <option value={2}>2 High</option>
            <option value={3}>3 Medium</option>
            <option value={4}>4 Low</option>
            <option value={5}>5 Lowest</option>
          </select>
          {errors.priority && <p className="error">{errors.priority[0]}</p>}
          </label>
        </div>

        <div>
          <label>Completed:&nbsp;
          <input
            type="checkbox"
            checked={formData.completed}
            onChange={(e) => setFormData({ ...formData, completed: e.target.checked })}
          />
          {errors.completed && <p className="error">{errors.completed[0]}</p>}
          </label>
        </div>

        <button className="primary-btn">Update</button>
      </form>
    </>
  );
}