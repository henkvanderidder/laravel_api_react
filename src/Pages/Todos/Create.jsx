import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../../Context/AppContext";

export default function CreateTodo() {
  const { token } = useContext(AppContext); // global state
  const navigate = useNavigate();

  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: 3,
  });

  async function handleCreate(e) {
    e.preventDefault();

    const res = await fetch("/api/todos", {
      method: "post",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    if (data.errors) {
      setErrors(data.errors);
    } else {
      navigate("/listtodos");
    }
  }

  return (
    <>
      <h1 className="title">Create a new todo task</h1>

      <form onSubmit={handleCreate} className="w-1/2 mx-auto space-y-6">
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
            value={formData.body}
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

        <button className="primary-btn">Create</button>
      </form>
    </>
  );

}