import React, {useState} from 'react';
import {View, Text, StyleSheet, useColorScheme, Alert} from 'react-native';
import { Input } from '@/components/ui/input';
import { Button } from "@/components/ui/button";
import { store } from "@/app/api/gift";
import {t} from "@/lang";
import {router, useLocalSearchParams} from 'expo-router';
import {Colors} from "@/constants/theme";

export default function GiftCreate() {
    const { wishlist_uuid } = useLocalSearchParams();
    const colorScheme = useColorScheme();
    const activeColors = Colors[colorScheme ?? 'light'];
    const [isCreating, setIsCreating] = useState<boolean>(false);

    const [name, setName] = useState<string>('');
    const [description, setDescription] = useState<string>('');
    const [estimated_price, setPrice] = useState<string>('');
    const [url, setUrl] = useState<string>('');
    const [image_path, setImagePath] = useState<string>('');
    const [desire_level, setDesireLevel] = useState<string>('');

    const handleCreate = async () => {
        setIsCreating(true);

        try {
            const payload = {
                name,
                description,
                estimated_price: parseFloat(estimated_price) || 0,
                url,
                image_path,
                desire_level: parseInt(desire_level) || 1,
                wishlist_uuid: wishlist_uuid!.toString(),
            }

            await store(payload);

            setName('');
            setDescription('');
            setPrice('');
            setUrl('');
            setImagePath('');
            setDesireLevel('');

            router.replace({
                pathname: "/(tabs)/wishlist/show",
                params: { wishlist_uuid: wishlist_uuid!.toString() }
            });
        } catch (error: any) {
            Alert.alert("Erreur de connexion", error.message);
        } finally {
            setIsCreating(false);
        }
    };

    return (
        <View style={styles.innerContainer}>

            <Text style={[styles.title, { color: activeColors.text }]}>
                {t('common.create')}
            </Text>

            <View style={styles.form}>
                <Input
                    label={t('common.name')}
                    value={name}
                    onChangeText={setName}
                    autoCapitalize="sentences"
                />

                <Input
                    label={t('common.description')}
                    value={description}
                    onChangeText={setDescription}
                    multiline
                />

                <Input
                    label={t('common.estimated_price')}
                    value={estimated_price}
                    onChangeText={setPrice}
                    keyboardType="numeric"
                />

                <Input
                    label={t('common.url')}
                    value={url}
                    onChangeText={setUrl}
                    keyboardType="url"
                    autoCapitalize="none"
                />

                <Input
                    label={t('common.image_path')}
                    value={image_path}
                    onChangeText={setImagePath}
                    keyboardType="url"
                    autoCapitalize="none"
                />

                <Input
                    label={t('common.desire_level')}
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

                <Button
                    title={t('common.validate')}
                    onPress={handleCreate}
                    isLoading={isCreating}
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