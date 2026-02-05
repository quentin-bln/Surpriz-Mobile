import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { t } from '@/lang';
import { getWishlistDetails } from '@/api/wishlist';

import ShowCard from '@/components/ui/show-card';

export default function ShowWishlist() {
    const params = useLocalSearchParams();
    const uuid = params.uuid;
    const [wishlist, setWishlist] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (uuid) fetchDetails();
    }, [uuid]);

    const fetchDetails = async () => {
        try {
            const idToFetch = Array.isArray(uuid) ? uuid[0] : uuid;
            const data = await getWishlistDetails(idToFetch as string);
            setWishlist(data);
        } catch (error) {
            console.error("Error wishlist show", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#4F46E5"/></View>;
    if (!wishlist) return <View style={styles.center}><Text>{t('wishlist.none')}</Text></View>;

    const creatorName = wishlist.user ? `${wishlist.user.firstname} ${wishlist.user.lastname}` : 'Moi';

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.scrollContent}>

                <ShowCard
                    mainTitle={t('wishlist.details')}
                    title={wishlist.title}
                    description={wishlist.description}

                    badge={{
                        text: wishlist.is_private ? t('wishlist.private') : t('wishlist.public'),
                        color: wishlist.is_private ? '#EF4444' : '#10B981'
                    }}

                    fields={[
                        { label: t('wishlist.by'), value: creatorName },
                        { label: 'Date', value: wishlist.event_date },
                        { label: 'Type', value: wishlist.type?.name },
                    ]}
                >
                    <View style={styles.itemsContainer}>
                        <Text style={styles.sectionTitle}>{t('gift.gifts')}</Text>
                        <View style={styles.emptyBox}>
                            <Text style={styles.emptyText}>TODO</Text>
                        </View>
                    </View>

                </ShowCard>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F9FAFB'
    },
    scrollContent: {
        padding: 20
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    itemsContainer: {
        marginTop: 10
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 12
    },
    emptyBox: {
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderStyle: 'dashed',
        borderRadius: 8,
        padding: 30,
        alignItems: 'center'
    },
    emptyText: {
        color: '#9CA3AF'
    }
});