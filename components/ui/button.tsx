import React from 'react';
import {
    TouchableOpacity,
    Text,
    ActivityIndicator,
    StyleSheet,
    TouchableOpacityProps,
    useColorScheme,
    StyleProp,
    ViewStyle,
    TextStyle
} from 'react-native';
import { Colors } from '@/constants/theme';

interface MyButtonProps extends TouchableOpacityProps {
    title: string;
    isLoading?: boolean;
    style?: StyleProp<ViewStyle>;
    textStyle?: StyleProp<TextStyle>;
}

export function Button({
                           title,
                           isLoading,
                           style,
                           textStyle,
                           disabled,
                           ...props
                       }: MyButtonProps) {
    const colorScheme = useColorScheme();
    const activeColors = Colors[colorScheme ?? 'light'];

    const isDisabled = isLoading || disabled;

    return (
        <TouchableOpacity
            style={[
                styles.button,
                { backgroundColor: activeColors.tint },
                isDisabled && styles.disabled,
                style
            ]}
            disabled={isDisabled}
            activeOpacity={0.8}
            {...props}
        >
            {isLoading ? (
                <ActivityIndicator color={activeColors.background} />
            ) : (
                <Text style={[
                    styles.text,
                    { color: activeColors.background },
                    textStyle
                ]}>
                    {title}
                </Text>
            )}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        marginTop: 8,
    },
    disabled: {
        opacity: 0.5,
    },
    text: {
        fontSize: 16,
        fontWeight: 'bold',
    },
});