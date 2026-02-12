import { Stack } from 'expo-router';

export default function WishlistLayout() {
    return <Stack screenOptions={{ headerShown: false }}>;
        <Stack.Screen
            name="invite"
            options={{
                presentation: 'modal',
                headerShown: true,
                title: 'Invite someone'
            }}
        />
    </Stack>
}