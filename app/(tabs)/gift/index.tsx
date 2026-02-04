import React, { useEffect, useState } from 'react';
import {View, Text, ActivityIndicator, FlatList, StyleSheet, TouchableOpacity, Alert} from 'react-native';
import {destroy, index} from "@/app/api/gift";
import {router, useLocalSearchParams} from 'expo-router';
import Card from "@/components/ui/card";
import { t } from '@/lang';

export default function GiftIndex() {
    const { uuid } = useLocalSearchParams();
    const [gifts, setGifts] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await index('019c2335-8512-7194-a1c9-6ed267cec987');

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
    }, []);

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

    const handleDelete = async (uuid: string) => {
        try {
            await destroy(uuid.toString());

            router.push({
                pathname: "/(tabs)/wishlist/show",
                params: { wishlist_uuid: uuid.toString() }
            });
        } catch (error: any) {
            Alert.alert("Erreur de connexion", error.message);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.headerTitle}>Mes Cadeaux ({gifts.length})</Text>

            <FlatList
                data={gifts}
                keyExtractor={(item) => item.uuid}
                contentContainerStyle={{ paddingBottom: 50 }}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        activeOpacity={0.7}
                        onPress={() => {
                            router.push({
                                pathname: "/gift/show",
                                params: { uuid: item.uuid }
                            });
                        }}
                    >
                        <Card
                            title={item.name}
                            subtitle={`${t('common.estimated_price')} : ${item.estimated_price} €`}
                            onEdit={() => {
                                router.push({
                                    pathname: "/gift/edit",
                                    params: { uuid: item.uuid }
                                });
                            }}
                            onDelete={() => handleDelete(item.uuid)}
                        />
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F2F2F2',
        paddingTop: 60,
        paddingHorizontal: 16,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFF',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
        color: '#333',
    }
});