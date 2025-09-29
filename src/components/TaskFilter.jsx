import React from 'react';
import { useRecoilState } from 'recoil';
import { taskFilterState } from '../atoms/filterAtom';

export default function TaskFilter() {
  const [filter, setFilter] = useRecoilState(taskFilterState);

  return (
    <div>
      <button onClick={() => setFilter('all')}>Todas</button>
      <button onClick={() => setFilter('completed')}>Concluídas</button>
      <button onClick={() => setFilter('pending')}>Pendentes</button>
    </div>
  );
}
