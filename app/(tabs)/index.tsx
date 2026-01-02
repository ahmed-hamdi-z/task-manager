import CreateTask from '@/components/create-task/create-task';
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Main App Component
export default function App() {
  return (
    <SafeAreaProvider>
      <CreateTask />
    </SafeAreaProvider>
  );
}
