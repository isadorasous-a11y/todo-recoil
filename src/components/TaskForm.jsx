import React, { useState } from 'react';
import { useRecoilState } from 'recoil';
import { taskListState } from '../atoms/taskAtom';

export default function TaskForm() {
  const [taskList, setTaskList] = useRecoilState(taskListState);
  const [input, setInput] = useState('');

  const addTask = () => {
    if (!input.trim()) return;
    setTaskList([...taskList, { id: Date.now(), text: input, isComplete: false }]);
    setInput('');
  };

  return (
    <div>
      <input value={input} onChange={e => setInput(e.target.value)} placeholder="Nova tarefa" />
      <button onClick={addTask}>Adicionar</button>
    </div>
  );
}
