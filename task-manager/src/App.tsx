import { useState } from "react";

interface TaskProps {
  title: string;
  completed: boolean;
}

const tasks: TaskProps[] = [
  {
    title: "Task 1",
    completed: false,
  },
  {
    title: "D",
    completed: true,  
  },
  {
    title: "B",
    completed: false,
  },
  {
    title: "A",
    completed: false,
  },
  {
    title: "cos tam",
    completed: false,
  },

]

function App() {
  const [taskList, setTaskList] = useState(tasks);
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("original");
  
  function HandleChange(key: string)
  {
    setTaskList(taskList.map(task => {
      if (task.title === key) {
        return { ...task, completed: !task.completed };
      }
      return task;
    }))
  }

  const filteredTasks = taskList.filter(task => {
    if (filter === "completed") return task.completed;
    if (filter === "uncompleted") return !task.completed;
    return true;
  });


  
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sort === "alphabetical") {
      return a.title.localeCompare(b.title);
    }
  
    if (sort === "status") {
      return Number(b.completed) - Number(a.completed);
    }
  
    return 0;
  });

  
  return (
    <div>
      <div>
        <label>Filtrowanie: </label>
        <select value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="all">Wszystkie</option>
          <option value="completed">Wykonane</option>
          <option value="uncompleted">Niewykonane</option>
        </select>

        <label> Sortowanie: </label>
        <select value={sort} onChange={e => setSort(e.target.value)}>
          <option value="original">Oryginalny porządek</option>
          <option value="alphabetical">Alfabetycznie</option>
          <option value="status">Według stanu</option>
        </select>
      </div>

      <div>
      {sortedTasks.map(task => (
        <div key={task.title}>
        <ul>
          <li>{task.title}</li> <input type="checkbox" defaultChecked={task.completed} onChange={() => HandleChange(task.title)}/>
        </ul>
      </div>
      ))}
      </div>

      <p>Niezrobione {taskList.filter(task => task.completed === false).length}</p>
    </div>
    
  );

}
export default App;