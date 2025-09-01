import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppContext } from "./Context/AppContext";
import { useContext } from "react";

import Layout from "./Pages/Layout";
import Home from "./Pages/Home";
import Register from "./Pages/Auth/Register";
import Login from "./Pages/Auth/Login";
import Create from "./Pages/Posts/Create";
import Show from "./Pages/Posts/Show";
import Update from "./Pages/Posts/Update";
import ListTodos from "./Pages/Todos/ListTodos";
import CreateTodo from "./Pages/Todos/Create";
import UpdateTodo from "./Pages/Todos/Update";

import './App.css'

// beperkt tot 1 function
export default function App() {
  const { user } = useContext(AppContext);
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout/>}>
          <Route index element={<Home/>} />

          <Route path="/home" element={<Home />} />
 
          <Route path="/register" element={user ? <Home /> : <Register/>} />
          <Route path="/login" element={user ? <Home /> : <Login/>} />
          <Route path="/create" element={user ? <Create /> : <Login/>} />
          
          <Route path="/posts/:id" element={<Show />} />
          <Route path="/posts/update/:id" element={user ? <Update /> : <Login />} />

          <Route path="/listtodos" element={ <ListTodos/> } />
          <Route path="/todos/create" element={user ? <CreateTodo /> : <Login />} />
          <Route path="/todos/update/:id" element={user ? <UpdateTodo /> : <Login />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

