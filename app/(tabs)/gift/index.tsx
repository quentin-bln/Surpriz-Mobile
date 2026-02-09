import React, {useCallback, useState} from 'react';
import {View, Text, ActivityIndicator, FlatList, StyleSheet, Alert} from 'react-native';
import {destroy, index} from "@/app/api/gift";
import {router, useFocusEffect, useLocalSearchParams} from 'expo-router';
import Card from "@/components/ui/card";
import { t } from '@/lang';


export default function GiftIndex({ scrollEnabled = true }: any) {
    const { wishlist_uuid } = useLocalSearchParams();
    const [gifts, setGifts] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useFocusEffect(
        useCallback(() => {
        const fetchData = async () => {
            if (!wishlist_uuid) return;

            try {
                const response = await index(wishlist_uuid.toString());

                if (response && response.gifts && Array.isArray(response.gifts)) {
                    setGifts(response.gifts);
                }
                else if (Array.isArray(response)) {
                    setGifts(response);
                } else {
                    console.log("Format inattendu, mais on a reçu :", response);
                    setGifts([]);
                }

            } catch (error: any) {
                console.error("ERREUR API :", error.message);
            } finally {
                setIsLoading(false);
            }
        };

        void fetchData();
    }, [wishlist_uuid]));

    if (isLoading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#0000ff" />
                <Text style={{marginTop: 10}}>{t('common.loading')}</Text>
            </View>
        );
    }

    if (!gifts || gifts.length === 0) {
        return (
            <View style={styles.center}>
                <Text style={{ fontSize: 18, color: 'grey' }}>{t('gift.no_gift_title')}</Text>
                <Text style={{ fontSize: 12, marginTop: 10 }}>{t('gift.no_gift_message')}</Text>
            </View>
        );
    }

    const handleDelete = async (gift_uuid: string) => {
        try {
            await destroy(gift_uuid.toString());

            router.replace({
                pathname: '/(tabs)/wishlist/show',
                params: {
                    wishlist_uuid: wishlist_uuid.toString(),
                    refresh: Date.now()
                }
            });
        } catch (error: any) {
            Alert.alert("Erreur de connexion", error.message);
        }
    };

    return (
        <View style={styles.container}>
            <FlatList
                data={gifts}
                keyExtractor={(item) => item.uuid}
                contentContainerStyle={{ paddingBottom: 50 }}
                scrollEnabled={scrollEnabled}
                renderItem={({ item }) => (
                    <Card
                        title={item.name}
                        subtitle={`${t('common.estimated_price')} : ${item.estimated_price} €`}
                        onShow={() => {
                            router.push({
                                pathname: "/gift/show",
                                params: { gift_uuid: item.uuid }
                            });
                        }}
                        onEdit={() => {
                            router.push({
                                pathname: "/gift/edit",
                                params: { gift_uuid: item.uuid }
                            });
                        }}
                        onDelete={() => handleDelete(item.uuid)}
                    />
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 16,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderStyle: 'dashed',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        backgroundColor: '#FFF',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
        color: '#333',
    }
});