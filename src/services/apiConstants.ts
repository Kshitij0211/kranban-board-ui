const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api/v1';
const API_PROTECTED_URL = process.env.REACT_APP_API_PROTECTED_URL || 'http://localhost:5000/api/protected/v1';

export const LOGIN = `${API_URL}/login`;
export const REGISTER = `${API_URL}/register`;

export const UPDATE_USER = `${API_PROTECTED_URL}/update`;
export const GET_USER = `${API_PROTECTED_URL}/getUser`;

export const CREATE_TASK = `${API_PROTECTED_URL}/task`;
export const GET_TASKS = `${API_PROTECTED_URL}/tasks`;
export const GET_TASK = (taskId: string) => `${API_PROTECTED_URL}/tasks/${taskId}`;
export const UPDATE_TASK = (taskId: string) => `${API_PROTECTED_URL}/tasks/${taskId}`;
export const DELETE_TASK = (taskId: string) => `${API_PROTECTED_URL}/tasks/${taskId}`;