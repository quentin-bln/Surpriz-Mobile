import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface CardProps {
    title: string;
    subtitle?: string | React.ReactNode;
    badge?: {
        text: string;
        color: string;
    };
    onEdit?: () => void;
    onShow?: () => void;
}

export default function Card({
                                 title,
                                 subtitle,
                                 badge,
                                 onEdit,
                                 onShow,
                             }: CardProps) {

    return (
        <View style={[styles.card]}>
            <View style={styles.header}>

                <View style={styles.infoContainer}>
                    <View style={styles.titleRow}>
                        <Text style={[styles.title]} numberOfLines={1}>
                            {title}
                        </Text>

                        {badge && (
                            <View style={[styles.badgeContainer, { backgroundColor: badge.color }]}>
                                <Text style={styles.badgeText}>{badge.text}</Text>
                            </View>
                        )}
                    </View>

                    {typeof subtitle === 'string' ? (
                        <Text style={styles.subtitle}>{subtitle}</Text>
                    ) : (
                        subtitle
                    )}
                </View>

                <View style={styles.actionsContainer}>

                    {onEdit && (
                        <TouchableOpacity onPress={onEdit} style={[styles.iconButton, styles.editButton]}>
                            <Ionicons name="pencil" size={18} color="#FFF" />
                        </TouchableOpacity>
                    )}

                    {onShow && (
                        <TouchableOpacity onPress={onShow} style={[styles.iconButton, styles.showButton]}>
                            <Ionicons name="eye" size={18} color="#AAA" />
                        </TouchableOpacity>
                    )}
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFF',
        borderRadius: 12,
        padding: 16,
        marginVertical: 8,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    infoContainer: {
        flex: 1,
        marginRight: 10,
        justifyContent: 'center',
    },

    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginRight: 8,
    },

    badgeContainer: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 12,
    },
    badgeText: {
        color: '#FFF',
        fontSize: 10,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },

    subtitle: {
        fontSize: 14,
        color: '#666',
    },
    actionsContainer: {
        flexDirection: 'row',
        gap: 8,
        alignItems: 'center',
    },
    iconButton: {
        width: 36,
        height: 36,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    editButton: {
        backgroundColor: '#3498db',
    },
    showButton: {
        backgroundColor: '#F3F4F6',
    },
});