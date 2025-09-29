import React from 'react';
import TaskForm from './components/TaskForm';
import TaskFilter from './components/TaskFilter';
import TaskList from './components/TaskList';

export default function App() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>To-Do List</h1>
      <TaskForm />
      <TaskFilter />
      <TaskList />
    </div>
  );
}
