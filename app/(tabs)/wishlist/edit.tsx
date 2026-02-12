import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Switch, ScrollView, Alert, Platform, TouchableOpacity, ActivityIndicator } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Picker } from '@react-native-picker/picker';
import DateTimePicker from '@react-native-community/datetimepicker';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { t } from "@/lang";

import { getWishlistDetails, updateWishlist, getWishlistTypes } from '@/app/api/wishlist';

export default function EditWishlist() {
    const { uuid } = useLocalSearchParams();

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState(new Date());
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [isPrivate, setIsPrivate] = useState(false);
    const [isSurprise, setIsSurprise] = useState(false);


    const [types, setTypes] = useState<any[]>([]);
    const [selectedTypeId, setSelectedTypeId] = useState<number | null>(null);

    useEffect(() => {
        if (uuid) loadData();
    }, [uuid]);

    const loadData = async () => {
        try {
            const id = Array.isArray(uuid) ? uuid[0] : uuid;

            const [typesData, listData] = await Promise.all([
                getWishlistTypes(),
                getWishlistDetails(id as string)
            ]);

            setTypes(typesData);


            setTitle(listData.title);
            setDescription(listData.description || '');

            if (listData.event_date) {
                setDate(new Date(listData.event_date));
            }

            setIsPrivate(Boolean(listData.is_private));
            setIsSurprise(Boolean(listData.is_surprise));

            const typeId = typeof listData.type === 'object' ? listData.type.id : listData.type_id;
            setSelectedTypeId(typeId || (typesData.length > 0 ? typesData[0].id : null));

        } catch (error) {
            Alert.alert(t('common.error'), t('form.alert_type'));
            router.back();
        } finally {
            setLoading(false);
        }
    };

    const handleUpdate = async () => {
        if (!title.trim()) {
            Alert.alert(t('form.alert_fields'));
            return;
        }

        setSubmitting(true);
        try {
            const id = Array.isArray(uuid) ? uuid[0] : uuid;

            await updateWishlist(id as string, {
                title,
                description,
                event_date: date.toISOString().split('T')[0],
                is_private: isPrivate,
                type_id: String(selectedTypeId),
                is_surprise: isSurprise
            });

            router.back();
        } catch (error) {
            Alert.alert(t('common.error'));
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return <View style={styles.center}><ActivityIndicator size="large" color="#4F46E5"/></View>;
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#F3F4F6' }}>
            <ScrollView contentContainerStyle={{ padding: 20 }}>

                <Text style={styles.mainTitle}>{t('wishlist.edit_title')}</Text>

                <View style={styles.card}>

                    <Input
                        label={t('wishlist.title_label')}
                        value={title}
                        onChangeText={setTitle}
                    />

                    <Text style={styles.label}>{t('wishlist.type_label')}</Text>
                    <View style={styles.pickerBox}>
                        <Picker selectedValue={selectedTypeId} onValueChange={setSelectedTypeId}>
                            {types.map(t => <Picker.Item key={t.id} label={t.name} value={t.id} />)}
                        </Picker>
                    </View>

                    <Input
                        label="Description"
                        value={description}
                        onChangeText={setDescription}
                        multiline
                    />

                    <Text style={styles.label}>{t('wishlist.date_label')}</Text>
                    <TouchableOpacity style={styles.dateBtn} onPress={() => setShowDatePicker(true)}>
                        <Text>{date.toLocaleDateString()}</Text>
                    </TouchableOpacity>

                    {showDatePicker && (
                        <DateTimePicker
                            value={date}
                            mode="date"
                            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                            onChange={(e, d) => { setShowDatePicker(Platform.OS === 'ios'); if(d) setDate(d); }}
                        />
                    )}

                    <View style={styles.switchRow}>
                        <View style={{flex: 1, marginRight: 10}}>
                            <Text style={styles.switchLabel}>{t('wishlist.switch_access_label')}</Text>
                            <Text style={styles.switchDesc}>
                                {isPrivate ? t('wishlist.switch_access_desc_private') : t('wishlist.switch_access_desc_public')}
                            </Text>
                        </View>
                        <Switch value={isPrivate} onValueChange={setIsPrivate} trackColor={{false: "#E5E7EB", true: "#3498db"}} />
                    </View>

                    <View style={styles.switchRow}>
                        <View style={{flex: 1, marginRight: 10}}>
                            <Text style={styles.switchLabel}>{t('wishlist.switch_surprise_label')}</Text>
                            <Text style={styles.switchDesc}>
                                {t('wishlist.switch_surprise_desc')}
                            </Text>
                        </View>
                        <Switch value={isSurprise} onValueChange={setIsSurprise} trackColor={{false: "#E5E7EB", true: "#3498db"}} />
                    </View>

                    <Button title={t('wishlist.edit')} onPress={handleUpdate} style={{marginTop: 10}}/>

                </View>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    card: {
        backgroundColor: '#FFF',
        borderRadius: 12,
        padding: 20
    },
    mainTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#000'
    },
    label: {
        marginBottom: 8,
        fontWeight: '600',
        fontSize: 14,
        color: '#1F2937'
    },
    pickerBox: {
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 8,
        marginBottom: 15,
        backgroundColor: '#F9FAFB'
    },
    dateBtn: {
        padding: 15,
        backgroundColor: '#F9FAFB',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 8,
        marginBottom: 15
    },
    switchRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
        marginTop: 10
    },
    switchLabel: {
        fontWeight: '600',
        fontSize: 16,
        marginBottom: 2
    },
    switchDesc: {
        fontSize: 12,
        color: '#6B7280'
    }
});