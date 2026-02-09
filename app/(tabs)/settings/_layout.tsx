import { Stack } from 'expo-router';
import { t } from '@/lang';

export default function SettingsLayout() {
    return (
        <Stack>
            <Stack.Screen
                name="profile"
                options={{
                    headerShown: false,
                    title: t('tabBar.profile')
                }}
            />
        </Stack>
    );
}