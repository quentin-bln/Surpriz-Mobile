import React, {useEffect, useState} from 'react';
import {View, Text, StyleSheet, ActivityIndicator, ScrollView, TouchableOpacity} from 'react-native';
import {useLocalSearchParams, Stack, router} from 'expo-router';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Ionicons} from '@expo/vector-icons';
import {t} from '@/lang';
import GiftIndex from '@/app/(tabs)/gift/index';


import {getWishlistDetails} from '@/app/api/wishlist';
import ShowCard from "@/components/ui/show-card";
import {Button} from "@/components/ui/button";

import InviteModal from '@/components/ui/invite-modal';

export default function ShowWishlist() {
    const {wishlist_uuid, refresh} = useLocalSearchParams();
    const uuid = wishlist_uuid?.toString();

    const [wishlist, setWishlist] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    const [modalVisible, setModalVisible] = useState(false);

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

    const creatorName = wishlist.user
        ? `${wishlist.user.firstname} ${wishlist.user.lastname}`
        : 'Me';

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>

                <View style={styles.actionBar}>
                    <TouchableOpacity
                        style={styles.inviteButton}
                        onPress={() => setModalVisible(true)}
                    >
                        <Ionicons name="mail-outline" size={20} color="#FFF" />
                        <Text style={styles.inviteButtonText}>Inviter par mail</Text>
                    </TouchableOpacity>
                </View>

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
                    <View style={styles.headerContainer}>
                        <Text style={styles.title}>{t('gift.gifts')}</Text>

                        <Button
                            title={t('gift.new_gift')}
                            onPress={() => router.replace({
                                pathname: '/(tabs)/gift/create',
                                params: { wishlist_uuid: wishlist.uuid}
                            })}
                            style={{backgroundColor: 'transparent', paddingRight: 0}}
                            textStyle={{fontSize: 20, marginRight: 20}}
                        />
                    </View>
                    <GiftIndex scrollEnabled={false}/>
                </View>

            </ShowCard>
            </ScrollView>
            <InviteModal
                visible={modalVisible}
                onClose={() => setModalVisible(false)}
                wishlistUuid={wishlist.uuid}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    headerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    actionBar: {
        marginBottom: 15,
        alignItems: 'flex-end',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    safeArea: {
        flex: 1,
        backgroundColor: '#F9FAFB',
        padding: 20
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    itemsContainer: {
        marginTop: 10,
        zIndex: 999,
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
    inviteButton: {
        flexDirection: 'row',
        backgroundColor: '#4F46E5',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
        alignItems: 'center',
        gap: 8,
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 1.41,
    },
    inviteButtonText: {
        color: '#FFF',
        fontWeight: '600',
        fontSize: 14
    },
    emptyText: {
        color: '#9CA3AF'
    }
});