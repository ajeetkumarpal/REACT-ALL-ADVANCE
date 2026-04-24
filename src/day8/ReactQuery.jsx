import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import React, { useState } from "react";
import { addTodo, deleteTodo, fetchTodos, updateTodo } from "../api/apiQuery";

const ReactQuery = () => {
  const [todoText, setTodoText] = useState("");
  const { error, isError, data, isLoading, isFetching } = useQuery({
    queryKey: ["todos"],
    queryFn: fetchTodos,
  });

  const queryClient = useQueryClient();

  const addMutation = useMutation({
    mutationFn: addTodo,
    onError: (error) => {
      console.log("Error:", error.message);
    },
    onSettled: () => {
      console.log(
        "Done ,means code run, in all case (success ya error dono me)",
      );
    },
    onSuccess: (newTodo) => {
      queryClient.setQueryData(["todos"], (oldData) => {
      
        return {
          ...oldData,
          todos: [ newTodo, ...oldData.todos],
        };
      });
      setTodoText(""); // Clear input after adding
        // queryClient.invalidateQueries(["todos"]);
    },
  });
  
  const addHandler = () => {
    if (!todoText.trim()) return; // Don't add empty todos
    addMutation.mutate({
      todo: todoText,
      completed: false,
      userId: 1,
    });
  };
/*

  const deleteMutation = useMutation({
    mutationFn: deleteTodo,
    onError: (error) => {
      console.log("Error:", error.message);
    },
    onSettled: () => {
      console.log(
        "Done ,means code run, in all case (success ya error dono me)",
      );
    },
    onSuccess: (deleteId) => {
      queryClient.setQueryData(["todos"], (oldData) => {
        if (!oldData) return oldData;
        return {
          ...oldData,
          todos: oldData.todos.filter((item) => item.id !== deleteId),
        };
      });
    },
  });
  
  const deleteHandler = (id) => {
    deleteMutation.mutate(id);
  };
*/

  if (isLoading) return "Loading...";
  if (isError) return "error..." + error.message;
  
  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-center gap-10 border border-gray-300 py-4">
        <input
          className="text-start flex-1 px-4 mx-4"
          value={todoText}
          onChange={(e) => setTodoText(e.target.value)}
          placeholder="add todo"
        />
        <button
          className="px-4 py-0.5 bg-gray-200 rounded-lg active:bg-gray-500"
          onClick={addHandler}
        >
          Add
        </button>
      </div>
      {data?.todos?.map((item) => (
        <div key={item.id} className="flex gap-4 py-1 bg-gray-200 px-4">
          <p>{item.todo}</p>
          {/* <button
            className="bg-green-500 rounded-lg px-4 py-1"
            onClick={() => deleteHandler(item.id)}
          >
            REMOVE
          </button> */}
        </div>
      ))}
    </div>
  );
};

export default ReactQuery;