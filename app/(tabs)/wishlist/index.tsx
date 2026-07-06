import React, {useEffect, useState} from 'react';
import {
    View,
    Text,
    ScrollView,
    ActivityIndicator,
    RefreshControl,
    StyleSheet,
    TouchableOpacity,
    FlatList
} from 'react-native';
import {router} from 'expo-router';
import {t} from '@/lang';

import {getWishlists, getCurrentUser} from '@/app/api/wishlist';
import Card from '@/components/ui/card';
import {Button} from '@/components/ui/button';

export default function IndexWishlist() {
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

    useEffect(() => {
        loadData();
    }, []);

    const onRefresh = () => {
        setRefreshing(true);
        loadData();
    };

    if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#4F46E5"/></View>;

    return (
        <ScrollView
            style={styles.container}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh}/>}
        >
            <View style={{height: 60}}/>
            <View style={styles.headerContainer}>
                <Text style={styles.headerTitle}>{t('wishlist.wishlist')}</Text>

                <Button
                    title="+ Nouvelle Liste"
                    onPress={() => router.push('/wishlist/create')}
                    style={styles.createButton}
                    textStyle={{fontSize: 14}}
                />
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>{t('wishlist.my_wishlists')}</Text>
                <FlatList
                    data={myWishlists}
                    scrollEnabled={false}
                    keyExtractor={(item) => item.uuid}
                    contentContainerStyle={{paddingBottom: 50}}
                    renderItem={({item}) => (
                        <TouchableOpacity
                            activeOpacity={0.7}
                            onPress={() => {
                                router.push({
                                    pathname: '/(tabs)/wishlist/show',
                                    params: {wishlist_uuid: item.uuid}
                                });
                            }}>
                            <Card
                                key={item.uuid}
                                title={item.title}
                                subtitle={item.event_date}
                                badge={{
                                    text: item.is_private ? t('wishlist.private') : t('wishlist.public'),
                                    color: item.is_private ? '#EF4444' : '#10B981'
                                }}

                                onEdit={() => {
                                    router.push({
                                        pathname: '/(tabs)/wishlist/edit',
                                        params: {uuid: item.uuid}
                                    })
                                }
                            }
                            />
                        </TouchableOpacity>
                    )}
                />
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>{t('wishlist.shared')}</Text>
                <FlatList
                    data={sharedWishlists}
                    scrollEnabled={false}
                    keyExtractor={(item) => item.uuid}
                    contentContainerStyle={{paddingBottom: 50}}
                    renderItem={({item}) => (
                        <TouchableOpacity
                            activeOpacity={0.7}
                            onPress={() => {
                                router.push({
                                    pathname: '/(tabs)/wishlist/show',
                                    params: {wishlist_uuid: item.uuid}
                                });
                            }}>
                            <Card
                                key={item.uuid}
                                title={item.title}
                                subtitle={`${t('wishlist.by')} ${item.user?.firstname || 'Inconnu'} • ${item.event_date || ''}`}
                            />
                        </TouchableOpacity>
                    )}
                />
            </View>
            <View style={{height: 40}}/>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3F4F6'
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: '800',
        paddingHorizontal: 20,
        marginBottom: 20
    },
    createButton: {
        paddingVertical: 8,
    },
    headerContainer: {
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    section: {paddingHorizontal: 20, marginBottom: 20},
    sectionTitle: {fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#555'},

});