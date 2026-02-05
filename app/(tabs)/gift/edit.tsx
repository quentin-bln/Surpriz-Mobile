import React, {useEffect, useState} from 'react';
import {View, Text, StyleSheet, useColorScheme, Alert} from 'react-native';
import {Input} from '@/components/ui/input';
import {Button} from "@/components/ui/button";
import {show, update} from "@/app/api/gift";
import {t} from "@/lang";
import {router, useLocalSearchParams} from 'expo-router';
import {Colors} from "@/constants/theme";

export default function GiftEdit() {
    const {gift_uuid} = useLocalSearchParams();
    const colorScheme = useColorScheme();
    const activeColors = Colors[colorScheme ?? 'light'];
    const [isSaving, setIsSaving] = useState<boolean>(false);

    const [name, setName] = useState<string>('');
    const [description, setDescription] = useState<string>('');
    const [estimated_price, setPrice] = useState<string>('');
    const [url, setUrl] = useState<string>('');
    const [image_path, setImagePath] = useState<string>('');
    const [desire_level, setDesireLevel] = useState<string>('');
    const [wishlist_gift_uuid, setWishlistUuid] = useState<string>('');

    const handleUpdate = async () => {
        setIsSaving(true);

        try {
            const payload = {
                name,
                description,
                estimated_price: parseFloat(estimated_price),
                url,
                image_path,
                desire_level: parseInt(desire_level),
                wishlist_gift_uuid,
            }

            await update(gift_uuid.toString(), payload);

            router.push({
                pathname: "/(tabs)/wishlist/show",
                params: {wishlist_gift_uuid}
            });
        } catch (error: any) {
            Alert.alert("Erreur de connexion", error.message);
        } finally {
            setIsSaving(false);
        }
    };


    useEffect(() => {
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

                if (!gift.wishlist.gift_uuid) return;
                setWishlistUuid(gift.wishlist.gift_uuid);
            } catch (error: any) {
                console.error("ERREUR API :", error.message);
            }
        };

        void fetchData();
    }, [gift_uuid]);

    return (
        <View style={styles.innerContainer}>

            <Text style={[styles.title, {color: activeColors.text}]}>
                {t('common.edit')}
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
                    onPress={handleUpdate}
                    isLoading={isSaving}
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