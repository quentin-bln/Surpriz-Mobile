<<<<<<< Updated upstream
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
=======
import React, {useEffect, useState} from 'react';
import {View, Text, StyleSheet, ActivityIndicator, ScrollView} from 'react-native';
import {useLocalSearchParams, Stack} from 'expo-router';
import {SafeAreaView} from 'react-native-safe-area-context';
import {t} from '@/lang';
import GiftIndex from '@/app/(tabs)/gift/index';


import {getWishlistDetails} from '@/app/api/wishlist';

export default function Show() {
    const {wishlist_uuid, refresh} = useLocalSearchParams();
    const uuid = wishlist_uuid?.toString();

>>>>>>> Stashed changes
    const [wishlist, setWishlist] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (uuid) fetchDetails();
    }, [uuid, refresh]);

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

<<<<<<< Updated upstream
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
=======
                <View style={styles.card}>

                    <View style={styles.headerRow}>
                        <Text style={styles.title}>{wishlist.title}</Text>
                        <View style={[
                            styles.badge,
                            {backgroundColor: wishlist.is_private ? '#EF4444' : '#10B981'}
                        ]}>
                            <Text style={[
                                styles.badgeText,
                                {color: wishlist.is_private ? '#FFF' : '#FFF'}
                            ]}>
                                {wishlist.is_private ? t('wishlist.private') : t('wishlist.public')}
                            </Text>
                        </View>
                    </View>

                    <View style={styles.divider}/>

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
                    <GiftIndex
                        key={refresh?.toString()}/>
                </View>
>>>>>>> Stashed changes

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
<<<<<<< Updated upstream
    safeArea: {
=======
    safeArea: {flex: 1, backgroundColor: '#F9FAFB'},
    scrollContent: {padding: 20},
    center: {flex: 1, justifyContent: 'center', alignItems: 'center'},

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
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
    emptyBox: {
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderStyle: 'dashed',
        borderRadius: 8,
        padding: 30,
        alignItems: 'center'
    },
=======
>>>>>>> Stashed changes
    emptyText: {
        color: '#9CA3AF'
    }
});