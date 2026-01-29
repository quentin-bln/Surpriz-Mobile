import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface WishlistCardProps {
    title: string;
    date: string;
    isPrivate: boolean;
    ownerName?: string;
    onPress: () => void;
}

export default function WishlistCard({ title, date, isPrivate, ownerName, onPress }: WishlistCardProps) {
    return (
        <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
            <View style={styles.header}>
                <Text style={styles.title} numberOfLines={1}>{title}</Text>
                {/* Badge (Rouge = Privé / Vert = Public) */}
                <View style={[styles.badge, isPrivate ? styles.badgePrivate : styles.badgePublic]}>
                    <Text style={[styles.badgeText, isPrivate ? styles.textPrivate : styles.textPublic]}>
                        {isPrivate ? 'PRIVÉ 🔒' : 'PUBLIC 🌍'}
                    </Text>
                </View>
            </View>

            <View style={styles.footer}>
                <Text style={styles.date}>📅 {date}</Text>
                {ownerName && (
                    <Text style={styles.owner}>Par : {ownerName}</Text>
                )}
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3, // Ombre pour Android
    },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
    title: { fontSize: 18, fontWeight: 'bold', color: '#1F2937', flex: 1, marginRight: 10 },
    badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
    badgePrivate: { backgroundColor: '#FEE2E2' },
    badgePublic: { backgroundColor: '#D1FAE5' },
    badgeText: { fontSize: 10, fontWeight: 'bold' },
    textPrivate: { color: '#991B1B' },
    textPublic: { color: '#065F46' },
    footer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
    date: { color: '#6B7280', fontSize: 14 },
    owner: { color: '#4F46E5', fontWeight: '600', fontSize: 14 },
});