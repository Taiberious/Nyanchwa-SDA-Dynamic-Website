import API from './axios';

export const fetchCurrentSermon = async () => {
  return await API.get('/sermons/current');
};

export const fetchPreviousSermons = async () => {
  return await API.get('/sermons/previous');
};