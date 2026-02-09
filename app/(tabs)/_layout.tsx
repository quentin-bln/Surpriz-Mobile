import { Tabs } from 'expo-router';
import React from 'react';
import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import {t} from "@/lang";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
        <Tabs.Screen
            name="wishlist"
            options={{
                title: t('tabBar.wishlist'),
                headerShown: false,
                tabBarIcon: ({ color }) => <IconSymbol size={28} name="list.bullet" color={color} />,
            }}
        />

        <Tabs.Screen
            name="settings"
            options={{
                title: t('tabBar.profile'),
                headerShown: false,
                tabBarIcon: ({ color }) => <IconSymbol size={28} name="person" color={color} />,
            }}
        />

        <Tabs.Screen
            name="index"
            options={{
                href: null,
                headerShown: false
            }}
        />
        <Tabs.Screen
            name="gift"
            options={{
                href: null,
                headerShown: false
            }}
        />
    </Tabs>
  );
}
