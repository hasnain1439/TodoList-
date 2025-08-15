import React, { useState } from "react";
import { Formik, Field, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import { AiOutlineDelete } from "react-icons/ai";
import { CiEdit } from "react-icons/ci";
// import ListItem from "./ListItem.jsx";

function TodoForm({confirm, updateConfirm}) {
  const validationSchema = Yup.object().shape({
    todo: Yup.string().min(3),
  });

  const [todos, setTodos] = useState([]);

 const deleteTodo = (clickedIndex) => {
  const demo = true;
  setTodos((prevTodos) => {
    if(demo == true){
      updateConfirm(true)
      if (confirm === true) {
      return prevTodos.filter((_, index) => index !== clickedIndex);
    }
    }
    return prevTodos; // return unchanged if check is false
  });
};

  return (
      <div className="w-[50%] h-auto  bg-white shadow-full p-[24px] rounded-[10px]">
        <h1 className="text-center text-[24px] font-[600]">TodoList</h1>

        <Formik
          initialValues={{ todo: "" }}
          validationSchema={validationSchema}
          validateOnBlur={false}
          onSubmit={(values, { resetForm }) => {
            const timestamp = new Date().toLocaleString(); // 📅 date + ⏰ time
            const newTodo = {
              text: values.todo,
              time: timestamp,
            };
            const alreadyExists = todos.some(
              (todo) => todo.text.toLowerCase() === newTodo.text.toLowerCase()
            );

            if (alreadyExists) {
              alert("Todo already exists!");
              return; // Stop adding
            }
            setTodos((prev) => [...prev, newTodo]);
            console.log(todos);
            resetForm();
          }}
        >
          <Form className="mt-[24px]">
            <div className="flex gap-3">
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

        <div className="mt-4 max-h-[250px] overflow-auto">
          {todos
            .map((todo, index) => (
              <div
                key={index}
                className="w-full py-[8px] px-[24px] bg-gray-300 shadow-xl rounded-[10px] mb-[10px]"
              >
                <div className="flex justify-between align-center">
                  <div className="text-start">
                    <h1 className="text-[18px]">{todo.text}</h1>
                    <p>{todo.time}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div
                      className="p-3 bg-[#E94C3C] hover:cursor-pointer rounded"
                      onClick={() => deleteTodo(index)}
                    >
                      <AiOutlineDelete className="text-[22px] text-white" />
                    </div>
                    <div className="p-3 bg-[#8F4DE8] hover:cursor-pointer rounded">
                      <CiEdit className="text-[22px] text-white" />
                    </div>
                  </div>
                </div>
              </div>
            ))
            .reverse()}
        </div>
    </div>
  );
}

export default TodoForm;
