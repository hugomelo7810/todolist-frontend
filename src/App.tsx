import './App.css'
import { useState } from 'react';

function App() {
    const [task, setTask] = useState('');
    const [tasks, setTasks] = useState<string[]>([]);

    function addTask() {
        setTasks([...tasks, task]);
    }

  return (
      <main>
          <header>
              <h1>ToDoList</h1>
              <p style={{ color: 'gray' }} >Organize suas tarefas.</p>
          </header>

          <section>
              {/* Formulário de tarefas */ }
              <input type="text" placeholder="Digite aqui sua tarefa" onChange={(event) => setTask(event.target.value)} value={task} ></input>
              <button type="button" onClick={addTask} >Adicionar tarefa</button>
              <p>{task}</p>
           </section>

          <section>
              {/* Lista de tarefas */ }
          </section>
    </main>
  )
}

export default App;
