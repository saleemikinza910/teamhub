import {useState, useEffect} from 'react';

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  role: 'admin' | 'operative' | 'analyst' | 'security specialist' | 'system analyst';
  address: {
    street: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) throw new Error('Failed to fetch users');
        const data = await response.json();
        const roles: ('admin' | 'operative' | 'analyst' | 'security specialist' | 'system analyst')[] = [
          'admin', 'operative', 'analyst', 'security specialist', 'system analyst'
        ];
        const updatedUsers = data.map((u: any) => ({
          ...u,
          role: roles[u.id % roles.length]
        }));
        setUsers(updatedUsers);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  return {users, loading, error};
}
