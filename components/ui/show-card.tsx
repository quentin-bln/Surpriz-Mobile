import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface Field {
    label: string;
    value: string | number | undefined | null;
}

interface BadgeProps {
    text: string;
    color: string;
    textColor?: string;
}

interface ShowCardProps {
    mainTitle?: string;
    title: string;
    badge?: BadgeProps;
    fields: Field[];
    description?: string;
    children?: React.ReactNode;
}

export default function ShowCard({
                                          mainTitle,
                                          title,
                                          badge,
                                          fields,
                                          description,
                                          children
                                      }: ShowCardProps) {

    return (
        <View>
            {mainTitle && (
                <Text style={styles.mainTitle}>{mainTitle}</Text>
            )}

            <View style={styles.card}>
                <View style={styles.headerRow}>
                    <Text style={styles.title}>{title}</Text>

                    {badge && (
                        <View style={[styles.badge, { backgroundColor: badge.color }]}>
                            <Text style={[styles.badgeText, { color: badge.textColor || '#FFF' }]}>
                                {badge.text}
                            </Text>
                        </View>
                    )}
                </View>

                <View style={styles.divider} />

                {fields.map((field, index) => (
                    field.value ? (
                        <View key={index} style={styles.infoRow}>
                            <Text style={styles.label}>{field.label}</Text>
                            <Text style={styles.value}>{field.value}</Text>
                        </View>
                    ) : null
                ))}

                {description && (
                    <View style={styles.descriptionBlock}>
                        <Text style={styles.label}>Description</Text>
                        <Text style={styles.description}>{description}</Text>
                    </View>
                )}
            </View>

            {children && (
                <View style={styles.childrenContainer}>
                    {children}
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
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
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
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
        textAlign: 'right',
        flex: 1,
        marginLeft: 10,
    },
    descriptionBlock: {
        marginTop: 8,
        paddingTop: 8,
        borderTopWidth: 1,
        borderTopColor: '#F3F4F6',
    },
    description: {
        fontSize: 14,
        color: '#374151',
        marginTop: 4,
        lineHeight: 20,
    },
    childrenContainer: {
        marginBottom: 20,
    }
});