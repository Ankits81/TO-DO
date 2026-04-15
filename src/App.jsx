import AddTodo from "./component/AddTodo";
import AppName from "./component/appName";
import './App.css';
import TodoItems from "./component/TodoItems";

function App() {

  const todoItems = [
    { name: "by milk", date: "17/02/2026" },
    { name: "by bread", date: "18/02/2026" },
    { name: "by eggs", date: "19/02/2026" }
  ];
      
  return (
    <center className="to-do container">
     <AppName />
     <AddTodo/>
     <TodoItems todoItems={todoItems}/>   
   </center>
  );
}

export default App;
