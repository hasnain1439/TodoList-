import React from "react";
import { Formik, Field, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import { AiOutlineDelete, AiOutlinePlus } from "react-icons/ai";
import { CiEdit } from "react-icons/ci";

function TodoForm({ todos, setTodos, askDeleteTodo, editFunction }) {
  
  const validationSchema = Yup.object().shape({
    todo: Yup.string().min(3, "Too short!").required("Required"),
  });

  return (
    <div className="w-full max-w-xl bg-white shadow-2xl rounded-2xl overflow-hidden border border-gray-100">
      
      {/* Header */}
      <div className="bg-blue-600 p-6 text-white text-center">
        <h1 className="text-2xl font-bold tracking-wide">My Tasks</h1>
        <p className="text-blue-100 text-sm opacity-80">{todos.length} Tasks Pending</p>
      </div>

      <div className="p-6">
        {/* Input Form */}
        <Formik
          initialValues={{ todo: "" }}
          validationSchema={validationSchema}
          validateOnBlur={false}
          onSubmit={(values, { resetForm }) => {
            const timestamp = new Date().toLocaleString('en-US', { hour: 'numeric', minute: 'numeric', hour12: true, month: 'short', day: 'numeric' });
            
            const newTodo = {
              text: values.todo,
              time: timestamp,
            };

            const alreadyExists = todos.some(
              (todo) => todo.text.toLowerCase() === newTodo.text.toLowerCase()
            );

            if (alreadyExists) {
              alert("This task already exists!");
              return;
            }

            setTodos((prev) => [...prev, newTodo]);
            resetForm();
          }}
        >
          {({ errors, touched }) => (
            <Form className="mb-6">
              <div className="relative">
                <div className="flex gap-2 items-start">
                  <div className="w-full">
                    <Field
                      type="text"
                      name="todo"
                      placeholder="Add a new task..."
                      className={`w-full px-4 py-3 bg-gray-50 border-2 ${
                        errors.todo && touched.todo ? "border-red-400" : "border-gray-200 focus:border-blue-500"
                      } rounded-xl outline-none transition-all text-gray-700`}
                    />
                    <ErrorMessage
                      name="todo"
                      component="div"
                      className="text-red-500 text-xs mt-1 ml-1 font-medium absolute"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white p-3.5 rounded-xl transition-colors shadow-lg shadow-blue-200 flex items-center justify-center"
                  >
                    <AiOutlinePlus size={24} />
                  </button>
                </div>
              </div>
            </Form>
          )}
        </Formik>

        {/* Todo List Area */}
        <div className="mt-6">
          <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-3">Recent Tasks</h3>
          
          <div className="max-h-[300px] overflow-y-auto pr-2 space-y-3 custom-scrollbar">
            {todos.length === 0 ? (
              <div className="text-center py-8 text-gray-400 text-sm">
                No tasks yet. Add one above!
              </div>
            ) : (
              [...todos].reverse().map((todo, index) => {
                 // Calculate original index because we reversed the array for display
                 const originalIndex = todos.length - 1 - index;

                 return (
                  <div
                    key={index}
                    className="group flex justify-between items-center p-4 bg-white border border-gray-100 hover:border-blue-300 hover:shadow-md rounded-xl transition-all duration-200"
                  >
                    <div className="flex flex-col">
                      <h1 className="text-gray-800 font-medium text-lg">{todo.text}</h1>
                      <span className="text-xs text-gray-400 font-light">{todo.time}</span>
                    </div>

                    <div className="flex items-center gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                      {/* Edit Button */}
                      <button
                        type="button"
                        onClick={() => editFunction && editFunction(originalIndex)}
                        className="p-2 bg-purple-50 text-purple-600 hover:bg-purple-600 hover:text-white rounded-lg transition-colors"
                        title="Edit"
                      >
                        <CiEdit size={20} />
                      </button>

                      {/* Delete Button */}
                      <button
                        type="button"
                        onClick={() => askDeleteTodo(originalIndex)}
                        className="p-2 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white rounded-lg transition-colors"
                        title="Delete"
                      >
                        <AiOutlineDelete size={20} />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TodoForm;