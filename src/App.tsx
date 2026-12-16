import './App.css'
import { useState } from 'react';

function App() {
    const [task, setTask] = useState('');
    const [tasks, setTasks] = useState<string[]>([]);

    function addTask() {
        if (task.trim() === '') {
            return;
        } else {
            setTasks([...tasks, task]);
            setTask('');
        }
    }

    function deleteTask(index: number) {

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
              {/*Listagem de tarefas */}
              <h1>Minhas tarefas</h1>

              <p>Total de tarefas: {tasks.length}</p>

              <div id="listaDeTarefas">
                  {tasks.map((task, index) => (
                  <p key={index}>{task}</p>
                  ))}
                  <button>Exluir</button>
              </div>
              
          </section>
    </main>
  )
}

export default App;
