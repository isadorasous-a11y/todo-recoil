import React from 'react';
import { useRecoilState, useRecoilValue } from 'recoil';
import { taskListState } from '../atoms/taskAtom';
import { filteredTaskListState } from '../selectors/taskSelector';

export default function TaskList() {
  const [taskList, setTaskList] = useRecoilState(taskListState);
  const filteredTasks = useRecoilValue(filteredTaskListState);

  const toggleComplete = id => {
    setTaskList(taskList.map(task => task.id === id ? { ...task, isComplete: !task.isComplete } : task));
  };

  const removeTask = id => {
    setTaskList(taskList.filter(task => task.id !== id));
  };

  return (
    <ul>
      {filteredTasks.map(task => (
        <li key={task.id}>
          <span style={{ textDecoration: task.isComplete ? 'line-through' : 'none' }}>{task.text}</span>
          <button onClick={() => toggleComplete(task.id)}>✓</button>
          <button onClick={() => removeTask(task.id)}>🗑️</button>
        </li>
      ))}
    </ul>
  );
}
