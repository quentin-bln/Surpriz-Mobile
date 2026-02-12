import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, Alert, StyleSheet } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { acceptInvitation, getCurrentUser } from '@/app/api/wishlist';

export default function InvitePage() {
    const { uuid } = useLocalSearchParams();
    const [status, setStatus] = useState('Vérification...');

    useEffect(() => {
        if (uuid) processInvitation();
    }, [uuid]);

    const processInvitation = async () => {
        try {
            const user = await getCurrentUser();
            if (!user) {
                Alert.alert("Connexion requise", "Connectez-vous pour accepter l'invitation", [
                    { text: "Se connecter", onPress: () => router.replace('/(auth)/login') }
                ]);
                return;
            }

            setStatus("Validation en cours...");
            await acceptInvitation(uuid as string);

            Alert.alert("Succès", "Vous avez rejoint la liste !", [
                { text: "Super", onPress: () => router.replace('/(tabs)/wishlist') }
            ]);

        } catch (error) {
            console.error(error);
            Alert.alert("Erreur", "Impossible d'accepter l'invitation.");
            router.replace('/(tabs)/wishlist');
        }
    };

    return (
        <View style={styles.center}>
            <ActivityIndicator size="large" color="#4F46E5" />
            <Text style={{marginTop: 20}}>{status}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    center:
        {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center'
        }
});