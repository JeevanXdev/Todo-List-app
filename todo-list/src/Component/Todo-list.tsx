import TodoItem from "./Todo-item";

type Todo = {
  id: number;
  task: string;
  completed: boolean;
};

type TodoListProps = {
  todos: Todo[];
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
};

function TodoList({ todos, toggleTodo, deleteTodo }: TodoListProps) {
  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          task={todo.task}
          completed={todo.completed}
          onToggle={() => toggleTodo(todo.id)}
          onDelete={() => deleteTodo(todo.id)}
        />
      ))}
    </ul>
  );
}

export default TodoList;
