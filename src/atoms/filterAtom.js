import { atom } from 'recoil';

export const taskFilterState = atom({
  key: 'taskFilterState',
  default: 'all', // all, completed, pending
});
