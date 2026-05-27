const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// ===== LOGS =====
function log(level, message) {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] [${level}] ${message}`);
}

// ===== BANCO DE DADOS SIMULADO =====
let tasks = [
  { id: 1, title: 'Estudar DevOps', done: false },
  { id: 2, title: 'Configurar CI/CD', done: false },
];

// ===== HEALTH CHECK (Monitoramento) =====
app.get('/health', (req, res) => {
  log('INFO', 'Health check solicitado');
  res.json({ status: 'OK', uptime: process.uptime() });
});

// ===== ROTAS (Microserviço de Tarefas) =====
app.get('/tasks', (req, res) => {
  log('INFO', 'Listando todas as tarefas');
  res.json(tasks);
});

app.post('/tasks', (req, res) => {
  const { title } = req.body;
  if (!title) {
    log('WARN', 'Tentativa de criar tarefa sem título');
    return res.status(400).json({ error: 'Título é obrigatório' });
  }
  const newTask = { id: Date.now(), title, done: false };
  tasks.push(newTask);
  log('INFO', `Tarefa criada: ${title}`);
  res.status(201).json(newTask);
});

app.put('/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) {
    log('ERROR', `Tarefa não encontrada: id ${req.params.id}`);
    return res.status(404).json({ error: 'Tarefa não encontrada' });
  }
  task.done = !task.done;
  log('INFO', `Tarefa atualizada: ${task.title}`);
  res.json(task);
});

app.delete('/tasks/:id', (req, res) => {
  const index = tasks.findIndex(t => t.id === parseInt(req.params.id));
  if (index === -1) {
    log('ERROR', `Tarefa não encontrada para deletar: id ${req.params.id}`);
    return res.status(404).json({ error: 'Tarefa não encontrada' });
  }
  tasks.splice(index, 1);
  log('INFO', `Tarefa deletada: id ${req.params.id}`);
  res.json({ message: 'Tarefa deletada' });
});

// ===== INICIAR SERVIDOR =====
const PORT = 3001;
app.listen(PORT, () => {
  log('INFO', `Servidor rodando na porta ${PORT}`);
});