import React, { useState } from 'react';
import { router } from 'expo-router';
import { t } from '@/lang';

import * as SecureStore from 'expo-secure-store';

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

import {login, setAuthToken} from '@/app/api/authenticate';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Colors } from '@/constants/theme';
import {json} from "node:stream/consumers";

export default function LoginScreen() {
    const colorScheme = useColorScheme();
    const activeColors = Colors[colorScheme ?? 'light'];

    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [isLoginLoading, setIsLoginLoading] = useState<boolean>(false);
    const [isRegisterLoading, setIsRegisterLoading] = useState<boolean>(false);

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert(t('login.alert_title'), t('login.alert_message'));
            return;
        }

        setIsLoginLoading(true);

        try {
            const response = await login(email, password);

            console.log("Token reçu :", response.token);
            await setAuthToken(response.token);

            const verif = await SecureStore.getItemAsync('user_jwt_token');
            console.log("Check :", verif);

            // router.replace('/views/wishlist');

            Alert.alert("Succès", `Connecté ! Token: ${response.token}`);

        } catch (error: any) {
            Alert.alert("Erreur de connexion", error.message);
        } finally {
            setIsLoginLoading(false);
        }
    };

    const handleRegister = async () => {
        setIsRegisterLoading(true);

        router.replace('/auth/register');

        setIsRegisterLoading(false);
    }

    const dismissKeyboard = () => Keyboard.dismiss();

    return (
        <TouchableWithoutFeedback onPress={dismissKeyboard}>
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={[styles.container, { backgroundColor: activeColors.background }]}
            >
                <View style={styles.innerContainer}>

                    <Text style={[styles.title, { color: activeColors.text }]}>
                        Surpriz
                    </Text>
                    <Text style={[styles.subtitle, { color: activeColors.icon }]}>
                        {t('login.title')}
                    </Text>

                    <View style={styles.form}>
                        <Input
                            label={t('common.email')}
                            placeholder="ex: eve.holt@reqres.in"
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoCorrect={false}
                        />

                        <Input
                            label={t('common.password')}
                            placeholder={t('common.ex_password')}
                            value={password}
                            onChangeText={setPassword}
                            autoCapitalize="none"
                            secureTextEntry
                        />

                        <Button
                            title={t('login.button')}
                            onPress={handleLogin}
                            isLoading={isLoginLoading}
                            style={styles.loginButton}
                        />

                        <Button
                            title={t('register.button')}
                            onPress={handleRegister}
                            isLoading={isRegisterLoading}
                            style={styles.registerButton}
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
    },
    registerButton: {
        marginTop: 16,
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: '#000',
    }
});