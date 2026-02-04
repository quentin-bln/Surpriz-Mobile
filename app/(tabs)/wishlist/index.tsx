import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, ActivityIndicator, RefreshControl, StyleSheet } from 'react-native';
import {router, useRouter} from 'expo-router';
import { t } from '@/lang';

import { getWishlists, getCurrentUser } from '@/api/wishlist';
import Card from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function WishlistScreen() {
    const router = useRouter();
    const [myWishlists, setMyWishlists] = useState<any[]>([]);
    const [sharedWishlists, setSharedWishlists] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const loadData = async () => {
        try {
            const [allLists, user] = await Promise.all([
                getWishlists(),
                getCurrentUser()
            ]);

            if (!user || !user.uuid) {
                console.log("No user found");
                setLoading(false);
                return;
            }

            const myUuid = user.uuid;
            const my_wishlists: any[] = [];
            const shared_wishlists: any[] = [];


            allLists.forEach((list: any) => {
                const isMine = list.user?.uuid === myUuid || list.user_uuid === myUuid;

                if (isMine) {
                    my_wishlists.push(list);
                } else {
                    shared_wishlists.push(list);
                }
            });

            setMyWishlists(my_wishlists);
            setSharedWishlists(shared_wishlists);

        } catch (error) {
            console.error("Error:", error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => { loadData(); }, []);

    const onRefresh = () => { setRefreshing(true); loadData(); };

    if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#4F46E5"/></View>;

    return (
        <ScrollView
            style={styles.container}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        >
            <View style={{height: 60}} />
            <View style={styles.headerContainer}>
                <Text style={styles.headerTitle}>{t('wishlist.wishlist')}</Text>
                
                <Button
                    title="+ Nouvelle Liste"
                    onPress={() => router.push('/wishlist/create')}
                    style={styles.createButton} 
                    textStyle={{ fontSize: 14 }}
                />
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>{t('wishlist.my_wishlists')}</Text>
                {myWishlists.map((wishlist) => (
                    <Card
                        key={wishlist.uuid}
                        title={wishlist.title}
                        subtitle={wishlist.event_date}
                        badge={{
                            text: wishlist.is_private ? t('wishlist.private') : t('wishlist.public'),
                            color: wishlist.is_private ? '#EF4444' : '#10B981'
                        }}

                        onShow={() => {
                            router.push({
                                pathname: '/(tabs)/wishlist/show',
                                params: { uuid: wishlist.uuid }
                            });
                        }}
                        onEdit={() => ''}
                    />
                ))}
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>{t('wishlist.shared')}</Text>
                {sharedWishlists.map((wishlist) => (
                    <Card
                        key={wishlist.uuid}
                        title={wishlist.title}
                        subtitle={`${t('wishlist.by')} ${wishlist.user?.firstname || 'Inconnu'} • ${wishlist.event_date || ''}`}

                        onShow={() => {
                            router.push({
                                pathname: '/(tabs)/wishlist/show',
                                params: { uuid: wishlist.uuid }
                            });
                        }}
                    />
                ))}
            </View>
            <View style={{height: 40}} />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F3F4F6' },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    headerTitle: { fontSize: 32, fontWeight: '800', paddingHorizontal: 20, marginBottom: 20 },
    createButton: {paddingVertical: 8,},
    headerContainer: {paddingHorizontal: 20, marginBottom: 20,},
    section: { paddingHorizontal: 20, marginBottom: 20 },
    sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#555' },

});