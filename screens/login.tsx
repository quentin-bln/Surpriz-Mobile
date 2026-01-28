import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Alert,
    KeyboardAvoidingView,
    Platform,
    TouchableWithoutFeedback,
    Keyboard,
    useColorScheme
} from 'react-native';

import { loginUser } from '@/services/api';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Colors } from '@/constants/theme';

export default function LoginScreen() {
    const colorScheme = useColorScheme();
    const activeColors = Colors[colorScheme ?? 'light'];

    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert("Champs manquants", "Veuillez remplir l'email et le mot de passe.");
            return;
        }

        setIsLoading(true);

        try {
            const response = await loginUser(email, password);

            console.log("Token reçu :", response.token);

            Alert.alert("Succès", `Connecté ! Token: ${response.token}`);

        } catch (error: any) {
            Alert.alert("Erreur de connexion", error.message);
        } finally {
            setIsLoading(false);
        }
    };

    const dismissKeyboard = () => Keyboard.dismiss();

    return (
        <TouchableWithoutFeedback onPress={dismissKeyboard}>
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={[styles.container, { backgroundColor: activeColors.background }]}
            >
                <View style={styles.innerContainer}>

                    <Text style={[styles.title, { color: activeColors.text }]}>
                        Bienvenue
                    </Text>
                    <Text style={[styles.subtitle, { color: activeColors.icon }]}>
                        Connectez-vous pour continuer
                    </Text>

                    <View style={styles.form}>
                        <Input
                            label="Email"
                            placeholder="ex: eve.holt@reqres.in"
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoCorrect={false}
                        />

                        <Input
                            label="Mot de passe"
                            placeholder="Votre mot de passe"
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry
                        />

                        <Button
                            title="Se connecter"
                            onPress={handleLogin}
                            isLoading={isLoading}
                            style={styles.loginButton}
                        />
                    </View>

                </View>
            </KeyboardAvoidingView>
        </TouchableWithoutFeedback>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    innerContainer: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 24,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        marginBottom: 32,
    },
    form: {
        width: '100%',
    },
    loginButton: {
        marginTop: 16,
    }
});