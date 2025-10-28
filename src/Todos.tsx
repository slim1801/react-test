import { db } from "@/store";
import {
  collection,
  onSnapshot,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
  Timestamp,
} from "firebase/firestore";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/Select";

import Todo, { TodoItem } from "@/Todo";

import useUserId from "@/hooks/useUser";
function Todos() {
  const [todos, setTodos] = useState<TodoItem[]>();
  const userId = useUserId();
  const [newTask, setNewTask] = useState("");
  const [newTaskPriority, setNewTaskPriority] = useState("medium");

  const sortedTodos = useMemo(() => {
    return todos?.sort((a, b) => a.created - b.created);
  }, [todos]);

  const onAddTodo = useCallback(() => {
    if (!userId) {
      return;
    }

    addDoc(collection(db, "users", userId, "todos"), {
      title: newTask,
      completed: false,
      priority: newTaskPriority,
      created: Timestamp.now().seconds,
    });

    setNewTask("");
    // setNewTaskPriority("medium");
  }, [userId, newTaskPriority, newTask]);

  const onRemoveTodo = useCallback(
    (todoId: string) => {
      if (!userId) {
        return;
      }

      deleteDoc(doc(db, "users", userId, "todos", todoId));
    },
    [userId],
  );

  const onCompleteTodo = useCallback(
    (todoId: string) => {
      if (!userId) {
        return;
      }

      updateDoc(doc(db, "users", userId, "todos", todoId), {
        completed: true,
      });
    },
    [userId],
  );

  useEffect(() => {
    if (!userId) {
      return;
    }

    const _unsubscribe = onSnapshot(
      collection(db, "users", userId, "todos"),
      (collection) => {
        // NOTE: types are wrong here
        const todos = collection.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as TodoItem[];
        setTodos(todos);
      },
    );

    return _unsubscribe;
  }, [userId]);

  const completedTodos = useMemo(
    () => sortedTodos?.filter((todo) => todo.completed),
    [sortedTodos],
  );

  return (
    <Card className="w-full md:w-[60%] mx-auto">
      <CardHeader>
        <CardTitle>Todo List</CardTitle>
        <CardDescription>Add new items using form below.</CardDescription>
      </CardHeader>
      <CardContent></CardContent>
      <CardFooter className="flex justify-between flex-col">
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
          </TabsList>
          <TabsContent value={"all"}>
            <ul>
              {todos?.map((todo) => (
                <Todo
                  key={todo.id}
                  todo={todo}
                  onRemove={onRemoveTodo}
                  onComplete={onCompleteTodo}
                />
              ))}
            </ul>
          </TabsContent>
          <TabsContent value={"completed"}>
            <ul className={"list-none space-y-2"}>
              {completedTodos?.map((todo) => (
                <Todo
                  key={todo.id}
                  todo={todo}
                  onRemove={onRemoveTodo}
                  onComplete={onCompleteTodo}
                />
              ))}
            </ul>
          </TabsContent>
        </Tabs>
        <form className="flex gap-2 w-full mt-4">
          <Input
            type="text"
            placeholder="Add a new task"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            className="flex-1"
          />
          <div>
            <Select value={newTaskPriority} onValueChange={setNewTaskPriority}>
              <SelectTrigger>
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button onClick={onAddTodo} type="submit" disabled={!newTask}>
            Add
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}

export default Todos;
