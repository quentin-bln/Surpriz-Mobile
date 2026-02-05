import React, {useCallback, useState} from 'react';
import {View, Text, StyleSheet, useColorScheme} from 'react-native';
import { Input } from '@/components/ui/input';
import {show} from "@/app/api/gift";
import {t} from "@/lang";
import {useFocusEffect, useLocalSearchParams} from 'expo-router';
import {Colors} from "@/constants/theme";

export default function GiftShow() {
    const { gift_uuid } = useLocalSearchParams();
    const colorScheme = useColorScheme();
    const activeColors = Colors[colorScheme ?? 'light'];

    const [name, setName] = useState<string>('');
    const [description, setDescription] = useState<string>('');
    const [estimated_price, setPrice] = useState<string>('');
    const [url, setUrl] = useState<string>('');
    const [image_path, setImagePath] = useState<string>('');
    const [desire_level, setDesireLevel] = useState<string>('');


    useFocusEffect(
        useCallback(() => {
        const fetchData = async () => {
            if (!gift_uuid) return;

            try {
                const response = await show(gift_uuid.toString());

                const gift = response.data;

                setName(gift.name || '');
                setDescription(gift.description || '');
                setPrice(String(gift.estimated_price) || '');
                setUrl(gift.url || '');
                setImagePath(gift.image_path || '');
                setDesireLevel(String(gift.desire_level) || '');
            } catch (error: any) {
                console.error("ERREUR API :", error.message);
            }
        };

        void fetchData();
    }, [gift_uuid]));

    return (
        <View style={styles.innerContainer}>

            <Text style={[styles.title, { color: activeColors.text }]}>
                {t('common.show')}
            </Text>

            <View style={styles.form}>
                <Input
                    label={t('common.name')}
                    value={name}
                    editable={false}
                />

                <Input
                    label={t('common.description')}
                    placeholder={t('common.ex_password')}
                    value={description}
                    onChangeText={setDescription}
                    multiline
                />

                <Input
                    label={t('common.estimated_price')}
                    placeholder={t('common.ex_password')}
                    value={estimated_price}
                    onChangeText={setPrice}
                    keyboardType="numeric"
                />

                <Input
                    label={t('common.url')}
                    placeholder={t('common.ex_password')}
                    value={url}
                    onChangeText={setUrl}
                    keyboardType="url"
                    autoCapitalize="none"
                />

                <Input
                    label={t('common.image_path')}
                    placeholder={t('common.ex_password')}
                    value={image_path}
                    onChangeText={setImagePath}
                    keyboardType="url"
                    autoCapitalize="none"
                />

                <Input
                    label={t('common.desire_level')}
                    placeholder={t('common.ex_password')}
                    value={desire_level}
                    keyboardType="number-pad"
                    maxLength={1}
                    onChangeText={(text) => {
                        if (text === '') {
                            setDesireLevel('');
                            return;
                        }

                        if (/^[1-5]$/.test(text)) {
                            setDesireLevel(text);
                        }
                    }}
                />
            </View>

        </View>
    );
}

const styles = StyleSheet.create({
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
    form: {
        width: '100%',
    },
});