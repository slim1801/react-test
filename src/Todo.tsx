import { Checkbox } from "@/components/ui/Checkbox";
import { Button } from "@/components/ui/Button";
import { Trash2Icon } from "lucide-react";

type TodoPriority = "low" | "medium" | "high";

export interface TodoItem {
  id: string;
  completed: boolean;
  title: string;
  priority: TodoPriority;
  created: number;
}

export interface TodoProps {
  onRemove?: (id: string) => void;
  completeChecked?: (id: string, checked: boolean) => void;
  todo?: TodoItem | null;
}

function Todo({ todo, onRemove, completeChecked }: TodoProps) {
  if (!todo) {
    return null;
  }

  return (
    <li
      className={`flex items-center justify-between rounded-md px-4 py-2 gap-2`}
    >
      <Checkbox
        id={`task-${todo.id}`}
        checked={todo.completed}
        onCheckedChange={() => completeChecked?.(todo.id, !todo.completed)}
      />
      <label
        htmlFor={`task-${todo.id}`}
        className={`text-base flex-1 font-medium ${
          todo.completed
            ? "line-through text-gray-500 dark:text-gray-400"
            : "text-gray-900 dark:text-gray-50"
        }`}
      >
        {todo.title}
      </label>
      <div
        className={`rounded-md px-2 py-1 text-xs font-medium ${
          todo.priority === "high"
            ? "bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-400"
            : todo.priority === "medium"
              ? "bg-yellow-100 text-yellow-600 dark:bg-yellow-900 dark:text-yellow-400"
              : "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400"
        }`}
      >
        {todo.priority}
      </div>
      <Button variant="ghost" size="icon" onClick={() => onRemove?.(todo.id)}>
        <Trash2Icon className="w-4 h-4" />
      </Button>
    </li>
  );
}

export default Todo;
