import axios from 'axios';

const client = axios.create({ baseURL: '/api' });

/**
 * Fetches internships from the Internshala search API.
 * The Vite proxy rewrites /api → https://internshala.com.
 *
 * Endpoint: GET https://internshala.com/hiring/search
 */
export async function fetchInternships(params = {}) {
  const { data } = await client.get('/hiring/search', {
    headers: {
      Accept: 'application/json, text/javascript, */*; q=0.01',
      'X-Requested-With': 'XMLHttpRequest',
    },
    params,
  });
  return data;
}
