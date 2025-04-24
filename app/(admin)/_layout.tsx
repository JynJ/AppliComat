// app/(admin)/_layout.tsx
import React from 'react';
import { Drawer } from 'expo-router/drawer';
import { Redirect } from 'expo-router';
import { useAuth } from '../../context/AuthContext';
import AdminSidebar from '../../components/admin/AdminSidebar';

export default function AdminLayout() {
  const { user, session, isLoading } = useAuth();
  
  // Vérifier si l'utilisateur est un administrateur
  if (isLoading) {
    return null; // ou un écran de chargement
  }
  
  if (!session || !user || user.role !== 'admin') {
    return <Redirect href="/Login" />;
  }
  
  return (
    <Drawer 
      drawerContent={(props) => <AdminSidebar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Drawer.Screen name="Dashboard" options={{ title: 'Tableau de Bord' , headerShown: true }} />
      <Drawer.Screen name="Projects" options={{ title: 'Projets', headerShown: true }} />
      <Drawer.Screen name="Users" options={{ title: 'Utilisateurs', headerShown: true }} />
      <Drawer.Screen name="Reports" options={{ title: 'Rapports', headerShown: true }} />
      <Drawer.Screen name="Settings" options={{ title: 'Paramètres', headerShown: true }} />
    </Drawer>
  );
}
