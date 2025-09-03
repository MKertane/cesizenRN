import React from 'react';
import { Tabs } from 'expo-router';
import AuthGuard from '@/guards/AuthGuard';

export default function TabsLayout() {
  return (
    <AuthGuard>
      <Tabs>
        <Tabs.Screen name="meditate" options={{ title: 'Meditate' }} />
        <Tabs.Screen name="affirmations" options={{ title: 'Affirmations' }} />
      </Tabs>
    </AuthGuard>
  );
}
