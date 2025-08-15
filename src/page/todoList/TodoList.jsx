import React, { useState } from "react";
import TodoForm from "./feature/TodoForm";
import { RxCross2 } from "react-icons/rx";
import { Formik, Field, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import { AiOutlineDelete } from "react-icons/ai";
import { CiEdit } from "react-icons/ci";

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [updateConfirmstate, setUpdateConfirmstate] = useState(false);
  const [todoToDelete, setTodoToDelete] = useState(null);
  const [todoEditIndex, setTodoEditIndex] = useState(null);
  const [todoEditText, setTodoEditText] = useState("");
  const [editMessageClose, seteditMessageClose] = useState(false);
  const [cancelEdit, setCancelEdit] = useState(true);

  // Show modal for delete confirmation
  const askDeleteTodo = (index) => {
    setTodoToDelete(index);
    setUpdateConfirmstate(true);
  };

  // Confirm deletion
  const confirmState = () => {
    if (todoToDelete !== null) {
      setTodos((prev) => prev.filter((_, i) => i !== todoToDelete));
    }
    setTodoToDelete(null);
    setUpdateConfirmstate(false);
  };

  const cancelState = () => {
    setTodoToDelete(null);
    setUpdateConfirmstate(false);
  };

  const editFunction = (editIndex) => {
    setTodoEditIndex(editIndex);
    setTodoEditText(todos[editIndex].text);
    seteditMessageClose(true);
  };

  const editCancel = () => {
    setCancelEdit(true);
    seteditMessageClose(false);
  };

  const validationSchema = Yup.object().shape({
    todo: Yup.string().min(3, "Must be at least 3 characters").required(),
  });

  return (
    <div className="w-full h-[100vh] bg-gray-300 flex justify-center items-center">
      <div className="lg:w-[50%] md:w-[70%] sm:w-[80%] w-[95%] h-auto bg-white shadow-full p-[24px] rounded-[10px]">
        <h1 className="text-center text-[24px] font-[600]">TodoList</h1>

        <Formik
          initialValues={{ todo: "" }}
          validationSchema={validationSchema}
          validateOnBlur={false}
          onSubmit={(values, { resetForm }) => {
            const timestamp = new Date().toLocaleString();
            const newTodo = {
              text: values.todo,
              time: timestamp,
            };

            const alreadyExists = todos.some(
              (todo) => todo.text.toLowerCase() === newTodo.text.toLowerCase()
            );

            if (alreadyExists) {
              alert("Todo already exists!");
              return;
            }

            setTodos((prev) => [...prev, newTodo]);
            resetForm();
          }}
        >
          <Form className="mt-[24px]">
            <div className="flex sm:flex-row flex-col gap-3">
              <Field
                type="text"
                name="todo"
                placeholder="Enter Title"
                className="border-2 border-gray-400 outline-1 outline-gray-500 px-3 py-3 rounded-[10px] w-full"
              />
              <ErrorMessage
                name="todo"
                component="div"
                className="text-red-500"
              />
              <button
                type="submit"
                className="rounded-[10px] px-[48px] py-[12px] bg-blue-400 text-white hover:cursor-pointer"
              >
                Add
              </button>
            </div>
          </Form>
        </Formik>

        {/* Todo List */}
        <div className="mt-4 max-h-[250px] overflow-auto">
          {todos
            .map((todo, index) => (
              <div
                key={index}
                className="w-full py-[8px] px-[12px] sm:px-[24px] bg-gray-300 shadow-xl rounded-[10px] mb-[10px]"
              >
                <div className="flex justify-between align-center">
                  <div className="text-start">
                    <h1 className="text-[18px]">{todo.text}</h1>
                    <p>{todo.time}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div
                      className="sm:p-3 p-2 bg-[#E94C3C] hover:cursor-pointer rounded"
                      onClick={() => askDeleteTodo(index)}
                    >
                      <AiOutlineDelete className="text-[22px] text-white" />
                    </div>
                    <div
                      className="sm:p-3 p-2 bg-[#8F4DE8] hover:cursor-pointer rounded"
                      onClick={() => editFunction(index)}
                    >
                      <CiEdit className="text-[22px] text-white" />
                    </div>
                  </div>
                </div>
              </div>
            ))
            .reverse()}
        </div>
      </div>
      {/* Confirmation modal */}
      <div
        className={`absolute w-full bg-gray-100 bg-opacity-50 h-[100vh] py-[5%] justify-center items-center transition-colors duration-3000 ${
          updateConfirmstate ? "flex" : "hidden"
        }`}
      >
        <div className="w-[50%] bg-[#E94C3C] shadow-full p-[24px] rounded-[10px] relative">
          <h1 className="text-[24px] text-white">
            Please confirm you want to delete this item.
          </h1>
          <div className="gap-3 mt-[48px] flex justify-end items-center">
            <button
              className="text-[18px] text-white px-[14px] py-[8px] rounded-[6px] bg-[#222831]"
              onClick={confirmState}
            >
              Confirm
            </button>
            <button
              className="text-[18px] px-[14px] py-[8px] rounded-[6px] bg-white"
              onClick={cancelState}
            >
              Cancel
            </button>
          </div>
          <div className="absolute top-3 right-3" onClick={cancelState}>
            <RxCross2 className="text-white text-[30px] hover:cursor-pointer" />
          </div>
        </div>
      </div>

      <div
        className={`absolute w-full bg-gray-100 bg-opacity-50 h-[100vh] py-[5%] justify-center items-center transition-colors duration-3000 ${
          editMessageClose ? "flex" : "hidden"
        }
        }`}
      >
        <div className="w-[50%] bg-[#E94C3C] shadow-full p-[24px] rounded-[10px] relative">
          <Formik
            initialValues={{ todo: todoEditText }}
            enableReinitialize // ✅ This lets the form update when todoEditText changes
            validationSchema={validationSchema}
            validateOnBlur={false}
            onSubmit={(values, { resetForm }) => {
              const updatedItems = [...todos];
              updatedItems[todoEditIndex].text = values.todo; // ✅ Update correct item
              setTodos(updatedItems);
              resetForm();
              seteditMessageClose(false); // ✅ Close modal after save
            }}
          >
            <Form>
              <Field
                type="text"
                name="todo"
                placeholder="Enter Title"
                className="px-3 py-3 mt-[30px] rounded-[10px] w-full"
              />
              <div className="gap-3 mt-[48px] flex justify-end items-center">
                <button
                  type="submit"
                  className="text-[18px] text-white px-[14px] py-[8px] rounded-[6px] bg-[#222831]"
                >
                  Save
                </button>
                <button
                  type="button"
                  className="text-[18px] px-[14px] py-[8px] rounded-[6px] bg-white"
                  onClick={editCancel}
                >
                  Cancel
                </button>
              </div>
              <div className="absolute top-3 right-3" onClick={editCancel}>
                <RxCross2 className="text-white text-[30px] hover:cursor-pointer" />
              </div>
            </Form>
          </Formik>
        </div>
      </div>
    </div>
  );
}

export default TodoList;
