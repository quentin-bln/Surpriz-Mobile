import React, { useState } from 'react';
import { t } from '@/lang';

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

import {register, setAuthToken} from '@/api/authenticate';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Colors } from '@/constants/theme';
import {router} from "expo-router";
import * as SecureStore from "expo-secure-store";

export default function LoginScreen() {
    const colorScheme = useColorScheme();
    const activeColors = Colors[colorScheme ?? 'light'];

    const [firstname, setFirstname] = useState<string>('');
    const [lastname, setLastname] = useState<string>('');
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [c_password, setCPassword] = useState<string>('');
    const [isLoginLoading, setIsLoginLoading] = useState<boolean>(false);
    const [isRegisterLoading, setIsRegisterLoading] = useState<boolean>(false);

    const handleRegister = async () => {
        if (!firstname || !lastname || !email || !password || !c_password) {
            Alert.alert("{t('register.alert_title')}", "{t('register.alert_message')}");
            return;
        }

        setIsLoginLoading(true);

        try {
            const response = await register(firstname, lastname, email, password, c_password);

            console.log("Token reçu :", response.token);
            await setAuthToken(response.token);

            const verif = await SecureStore.getItemAsync('user_jwt_token');
            console.log("Check :", verif);

            Alert.alert("Succès", `Connecté ! Token: ${response.token}`);

        } catch (error: any) {
            Alert.alert("Erreur de connexion", error.message);
        } finally {
            setIsLoginLoading(false);
        }
    }

    const handleLogin = async () => {
        setIsRegisterLoading(true);

        router.replace('/auth/login');

        setIsRegisterLoading(false);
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
                        Surpriz
                    </Text>
                    <Text style={[styles.subtitle, { color: activeColors.icon }]}>
                        {t('register.title')}
                    </Text>

                    <View style={styles.form}>
                        <Input
                            label={t('common.firstname')}
                            placeholder={t('common.ex_firstname')}
                            value={firstname}
                            onChangeText={setFirstname}
                            autoCorrect={false}
                        />

                        <Input
                            label={t('common.lastname')}
                            placeholder={t('common.ex_lastname')}
                            value={lastname}
                            onChangeText={setLastname}
                            autoCorrect={false}
                        />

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

                        <Input
                            label={t('common.password')}
                            placeholder={t('common.ex_password')}
                            value={c_password}
                            onChangeText={setCPassword}
                            autoCapitalize="none"
                            secureTextEntry
                        />

                        <Button
                            title={t('register.button')}
                            onPress={handleRegister}
                            isLoading={isLoginLoading}
                            style={styles.registerButton}
                        />

                        <Button
                            title={t('login.button')}
                            onPress={handleLogin}
                            isLoading={isRegisterLoading}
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
    registerButton: {
        marginTop: 16,
    },
    loginButton: {
        marginTop: 16,
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: '#000',
    }
});