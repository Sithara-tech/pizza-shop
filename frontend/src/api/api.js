import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:8080' });

export const fetchItems = () => API.get('/items');
export const createItem = (newItem) => API.post('/items', newItem);
export const createInvoice = (invoiceData) => API.post('/invoices', invoiceData);
export const deleteItems = () => API.delete('/item');

