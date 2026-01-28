import React from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    TextInputProps,
    useColorScheme,
    StyleProp,
    ViewStyle,
    TextStyle
} from 'react-native';

import { Colors } from '@/constants/theme';

interface MyInputProps extends TextInputProps {
    label?: string;
    error?: string;
    containerStyle?: StyleProp<ViewStyle>;
    labelStyle?: StyleProp<TextStyle>;
}

export function Input({
                          label,
                          error,
                          style,
                          containerStyle,
                          labelStyle,
                          ...props
                      }: MyInputProps) {

    const colorScheme = useColorScheme();

    const activeColors = Colors[colorScheme ?? 'light'];

    return (
        <View style={[styles.container, containerStyle]}>
            {label && (
                <Text style={[styles.label, { color: activeColors.text }, labelStyle]}>
                    {label}
                </Text>
            )}

            <TextInput
                style={[
                    styles.input,
                    {
                        backgroundColor: activeColors.background,
                        borderColor: activeColors.icon,
                        color: activeColors.text
                    },
                    error ? styles.inputError : undefined,
                    style
                ]}

                placeholderTextColor={activeColors.icon}
                {...props}
            />

            {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
        width: '100%',
    },
    label: {
        marginBottom: 8,
        fontSize: 14,
        fontWeight: '600',
    },
    input: {
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 8,
        borderWidth: 1,
        fontSize: 16,
    },
    inputError: {
        borderColor: '#dc2626',
    },
    errorText: {
        color: '#dc2626',
        fontSize: 12,
        marginTop: 4,
    },
});