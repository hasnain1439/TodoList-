import React, { useState, useEffect } from "react";
import { Formik, Field, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import { FiTrash2, FiEdit2, FiCheck, FiX, FiPlus } from "react-icons/fi"; // Using Feather Icons for a cleaner look

function TodoList() {
  // Load initial state from LocalStorage
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  // State for Modals
  const [deleteModal, setDeleteModal] = useState({ show: false, id: null });
  const [editModal, setEditModal] = useState({ show: false, id: null, text: "" });

  // Save to LocalStorage whenever todos change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const validationSchema = Yup.object().shape({
    todo: Yup.string().min(3, "Too short!").required("Required"),
  });

  // --- Actions ---

  const handleAdd = (values, { resetForm }) => {
    const newTodo = {
      id: Date.now(), // Unique ID
      text: values.todo,
      time: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }),
      completed: false,
    };
    
    // Check duplicates
    if (todos.some((t) => t.text.toLowerCase() === newTodo.text.toLowerCase())) {
      alert("This task already exists!");
      return;
    }

    setTodos([newTodo, ...todos]);
    resetForm();
  };

  const handleToggleComplete = (id) => {
    setTodos(todos.map((todo) => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const confirmDelete = () => {
    setTodos(todos.filter((todo) => todo.id !== deleteModal.id));
    setDeleteModal({ show: false, id: null });
  };

  const saveEdit = (values) => {
    setTodos(todos.map((todo) => 
      todo.id === editModal.id ? { ...todo, text: values.todo } : todo
    ));
    setEditModal({ show: false, id: null, text: "" });
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex justify-center items-start py-10 sm:py-20 font-sans text-slate-800">
      
      {/* Main Card */}
      <div className="w-[95%] sm:w-[80%] md:w-[60%] lg:w-[45%] bg-white rounded-2xl shadow-2xl overflow-hidden min-h-[500px] flex flex-col">
        
        {/* Header */}
        <div className="bg-indigo-600 p-8 text-white">
          <h1 className="text-3xl font-bold tracking-tight">My Tasks</h1>
          <p className="text-indigo-200 mt-2 text-sm">
            {todos.filter(t => !t.completed).length} tasks remaining
          </p>
        </div>

        {/* Input Section */}
        <div className="p-6 border-b border-gray-100">
          <Formik
            initialValues={{ todo: "" }}
            validationSchema={validationSchema}
            validateOnBlur={false}
            onSubmit={handleAdd}
          >
            {({ errors, touched }) => (
              <Form className="relative">
                <div className="flex gap-2">
                  <div className="w-full relative">
                    <Field
                      type="text"
                      name="todo"
                      placeholder="What needs to be done?"
                      autoComplete="off"
                      className={`w-full pl-4 pr-4 py-3 bg-gray-50 border-2 ${
                        errors.todo && touched.todo ? "border-red-400 focus:border-red-500" : "border-gray-200 focus:border-indigo-500"
                      } rounded-xl outline-none transition-all font-medium text-gray-700 placeholder-gray-400`}
                    />
                    <ErrorMessage name="todo" component="div" className="absolute -bottom-5 left-2 text-xs text-red-500 font-medium" />
                  </div>
                  <button
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-xl transition-colors flex items-center justify-center shadow-lg shadow-indigo-200"
                  >
                    <FiPlus size={24} />
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>

        {/* Todo List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50/50">
          {todos.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-48 text-gray-400 opacity-60">
              <div className="text-6xl mb-4">📝</div>
              <p>No tasks yet. Add one above!</p>
            </div>
          ) : (
            todos.map((todo) => (
              <div
                key={todo.id}
                className={`group flex items-center justify-between p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 ${
                  todo.completed ? "opacity-60 bg-gray-50" : ""
                }`}
              >
                {/* Checkbox & Text */}
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div 
                    onClick={() => handleToggleComplete(todo.id)}
                    className={`w-6 h-6 rounded-full border-2 cursor-pointer flex items-center justify-center transition-colors ${
                      todo.completed ? "bg-green-500 border-green-500" : "border-gray-300 hover:border-indigo-400"
                    }`}
                  >
                    {todo.completed && <FiCheck className="text-white text-sm" />}
                  </div>
                  
                  <div className="flex flex-col min-w-0">
                    <span 
                      className={`text-lg font-medium truncate transition-all cursor-pointer select-none ${
                        todo.completed ? "line-through text-gray-400" : "text-gray-700"
                      }`}
                      onClick={() => handleToggleComplete(todo.id)}
                    >
                      {todo.text}
                    </span>
                    <span className="text-xs text-gray-400">{todo.time}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => setEditModal({ show: true, id: todo.id, text: todo.text })}
                    className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                  >
                    <FiEdit2 size={18} />
                  </button>
                  <button
                    onClick={() => setDeleteModal({ show: true, id: todo.id })}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <FiTrash2 size={18} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* --- Delete Confirmation Modal --- */}
      {deleteModal.show && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-white w-full max-w-sm rounded-2xl p-6 shadow-2xl transform transition-all scale-100">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
                <FiTrash2 className="text-red-600 text-xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Delete Task?</h3>
              <p className="text-gray-500 mt-2 mb-6">Are you sure you want to delete this task? This action cannot be undone.</p>
              
              <div className="flex gap-3 w-full">
                <button
                  onClick={() => setDeleteModal({ show: false, id: null })}
                  className="flex-1 py-2.5 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  className="flex-1 py-2.5 px-4 bg-red-600 hover:bg-red-700 text-white rounded-xl font-medium transition-colors shadow-lg shadow-red-200"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- Edit Modal --- */}
      {editModal.show && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-2xl relative">
            <button 
              onClick={() => setEditModal({ show: false, id: null, text: "" })}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <FiX size={24} />
            </button>
            
            <h3 className="text-xl font-bold text-gray-900 mb-6">Edit Task</h3>
            
            <Formik
              initialValues={{ todo: editModal.text }}
              validationSchema={validationSchema}
              onSubmit={saveEdit}
            >
              {({ errors, touched }) => (
                <Form>
                  <div className="mb-6">
                    <Field
                      type="text"
                      name="todo"
                      autoFocus
                      className={`w-full p-4 bg-gray-50 border-2 ${
                        errors.todo && touched.todo ? "border-red-300" : "border-gray-200 focus:border-indigo-500"
                      } rounded-xl outline-none transition-colors text-lg text-gray-700`}
                    />
                    <ErrorMessage name="todo" component="div" className="text-red-500 text-sm mt-1" />
                  </div>
                  
                  <div className="flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setEditModal({ show: false, id: null, text: "" })}
                      className="px-6 py-2.5 text-gray-500 hover:bg-gray-100 rounded-xl font-medium transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium shadow-lg shadow-indigo-200 transition-colors"
                    >
                      Save Changes
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      )}

    </div>
  );
}

export default TodoList;