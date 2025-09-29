import { selector } from 'recoil';
import { taskListState } from '../atoms/taskAtom';
import { taskFilterState } from '../atoms/filterAtom';

export const filteredTaskListState = selector({
  key: 'filteredTaskListState',
  get: ({ get }) => {
    const filter = get(taskFilterState);
    const list = get(taskListState);

    switch (filter) {
      case 'completed':
        return list.filter(task => task.isComplete);
      case 'pending':
        return list.filter(task => !task.isComplete);
      default:
        return list;
    }
  },
});
