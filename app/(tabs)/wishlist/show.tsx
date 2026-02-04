import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, ScrollView } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { t } from '@/lang';


import { getWishlistDetails } from '@/api/wishlist';

export default function Show() {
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
            console.error("Erreur Show Wishlist:", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#4F46E5"/>
            </View>
        );
    }

    if (!wishlist) {
        return (
            <View style={styles.center}>
                <Text>Wishlist introuvable</Text>
            </View>
        );
    }

    const creatorName = wishlist.user
        ? `${wishlist.user.firstname} ${wishlist.user.lastname}`
        : '';

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.scrollContent}>


                <Text style={styles.mainTitle}>
                    {t('wishlist.details')}
                </Text>

                <View style={styles.card}>

                    <View style={styles.headerRow}>
                        <Text style={styles.title}>{wishlist.title}</Text>
                        <View style={[
                            styles.badge,
                            { backgroundColor: wishlist.is_private ? '#EF4444' : '#10B981' }
                        ]}>
                            <Text style={[
                                styles.badgeText,
                                { color: wishlist.is_private ? '#FFF' : '#FFF'}
                            ]}>
                                {wishlist.is_private ? t('wishlist.private') : t('wishlist.public')}
                            </Text>
                        </View>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.infoRow}>
                        <Text style={styles.label}>{t('wishlist.by')}</Text>
                        <Text style={styles.value}>{creatorName}</Text>
                    </View>

                    <View style={styles.infoRow}>
                        <Text style={styles.label}>Date</Text>
                        <Text style={styles.value}>{wishlist.event_date || '-'}</Text>
                    </View>

                    {wishlist.description && (
                        <View style={styles.descriptionBlock}>
                            <Text style={styles.label}>Description</Text>
                            <Text style={styles.description}>{wishlist.description}</Text>
                        </View>
                    )}
                </View>

                <View style={styles.itemsContainer}>
                    <Text style={styles.sectionTitle}>{t('gift.gifts')}</Text>
                    <View style={styles.emptyBox}>
                        <Text style={styles.emptyText}>TODO GIFTS</Text>
                    </View>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#F9FAFB' },
    scrollContent: { padding: 20 },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },

    mainTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 20,
    },

    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 20,
        marginBottom: 24,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 16,
    },
    title: {
        fontSize: 20,
        fontWeight: '700',
        color: '#111827',
        flex: 1,
        marginRight: 10,
    },
    badge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
    },
    badgeText: {
        fontSize: 11,
        fontWeight: '600',
        textTransform: 'uppercase',
    },
    divider: {
        height: 1,
        backgroundColor: '#F3F4F6',
        marginBottom: 16,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    label: {
        fontSize: 14,
        color: '#6B7280',
    },
    value: {
        fontSize: 14,
        fontWeight: '500',
        color: '#1F2937',
    },
    descriptionBlock: {
        marginTop: 8,
    },
    description: {
        fontSize: 14,
        color: '#1f1e1d',
        marginTop: 4,
        lineHeight: 20,
    },

    itemsContainer: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#111827',
        marginBottom: 12,
        marginLeft: 4,
    },
    emptyBox: {
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderStyle: 'dashed',
        borderRadius: 8,
        padding: 30,
        alignItems: 'center',
    },
    emptyText: {
        color: '#9CA3AF',
        fontSize: 14,
    }
});