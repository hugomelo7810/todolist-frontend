import './App.css'
import { useState } from 'react';

interface Task {
    title: string
    completed: boolean;
}

function App() {
    const [task, setTask] = useState('');
    const [tasks, setTasks] = useState<Task[]>([]);

    function addTask() {
        if (task.trim() === '') {
            return;
        } else {
            setTasks([...tasks, {
                title: task,
                completed: false
            }]);

            setTask('');
        }
    }

    function deleteTask(index: number) {
        const newTasks = tasks.filter((task, taskIndex) => taskIndex !== index);
        setTasks(newTasks);
    }

    function toggleTask(index: number) {
        const newTasks = tasks.map((task, taskIndex) => {
            if (taskIndex === index) {
                return { ...task, completed: !task.completed };
            }

            return task;
        })

        setTasks(newTasks);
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
           </section>

          <section>
              {/*Listagem de tarefas */}
              <h1>Minhas tarefas</h1>

              <p>Total de tarefas: {tasks.length}</p>

              <div id="listaDeTarefas">
                  {tasks.map((task, index) => (
                      <div className="tarefa" key={index}>
                          <p style={{ textDecoration: task.completed ? 'line-through' : 'none'}} >{task.title}</p>
                          <button type="button" onClick={() => deleteTask(index)} className="excluir">
                              Excluir
                          </button>
                          <button type="button" onClick={() => toggleTask(index) } className="concluir">{task.completed ? 'Reabrir' : 'Concluir'}</button>
                      </div>
                  ))}
              </div>
              
          </section>
    </main>
  )
}

export default App;
