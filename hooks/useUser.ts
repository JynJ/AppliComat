// hooks/useUsers.ts
import { useState, useEffect } from 'react';

export type User = {
  id: string;
  nom: string;
  email: string;
  role: 'admin' | 'standard';
  date_creation: string;
};

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      
      // Données fictives pour démonstration
      const mockUsers: User[] = [
        {
          id: '1',
          nom: 'Admin',
          email: 'admin@comat.fr',
          role: 'admin',
          date_creation: '2025-01-15T10:30:00Z'
        },
        {
          id: '2',
          nom: 'Jean Dupont',
          email: 'jean.dupont@comat.fr',
          role: 'standard',
          date_creation: '2025-03-10T14:15:00Z'
        },
        {
          id: '3',
          nom: 'Marie Martin',
          email: 'marie.martin@comat.fr',
          role: 'standard',
          date_creation: '2025-04-05T09:45:00Z'
        }
      ];
      
      setUsers(mockUsers);
      setLoading(false);
    } catch (err) {
      setError('Erreur lors du chargement des utilisateurs');
      setLoading(false);
      console.error('Erreur fetchUsers:', err);
    }
  };

  // Autres fonctions CRUD (createUser, updateUser, deleteUser)
  
  return {
    users,
    loading,
    error,
    createUser: async () => ({}), // Implémenter selon besoin
    updateUser: async () => ({}), // Implémenter selon besoin
    deleteUser: async () => ({}), // Implémenter selon besoin
    refreshUsers: fetchUsers
  };
}
