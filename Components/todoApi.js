import {get} from '../api';

export const getTodo = id => {
  return get(`/todos/${id}`);
};

export const getTodos = params => {
  return get('/todos', params);
};
