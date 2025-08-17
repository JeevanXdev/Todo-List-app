type TodoItemProps = {
  task: string;
  completed: boolean;
  onToggle: () => void;
  onDelete: () => void;
};

function TodoItem({ task, completed, onToggle, onDelete }: TodoItemProps) {
  return (
    <li style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
      <span 
        onClick={onToggle} 
        style={{
          textDecoration: completed ? "line-through" : "none",
          cursor: "pointer"
        }}
      >
        {task}
      </span>
      <button onClick={onDelete} style={{ marginLeft: "10px" }}>❌</button>
    </li>
  );
}

export default TodoItem;
