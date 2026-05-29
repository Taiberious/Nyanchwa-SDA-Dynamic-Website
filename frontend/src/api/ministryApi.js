import API from './axios';

export const fetchMinistries = async () => {
  return await API.get('/ministries');
};

export const fetchMinistry = async (id) => {
  return await API.get(`/ministries/${id}`);
};