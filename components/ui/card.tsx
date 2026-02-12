import React, {useRef} from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Alert,
    Dimensions
} from 'react-native';
import Swipeable, {SwipeableMethods} from 'react-native-gesture-handler/ReanimatedSwipeable';
import {Ionicons} from '@expo/vector-icons';
import {t} from '@/lang';

const SCREEN_WIDTH = Dimensions.get('window').width;
const ACTION_WIDTH = SCREEN_WIDTH * 0.30;

interface CardProps {
    title: string;
    subtitle?: string | React.ReactNode;

    badge?: {
        text: string;
        color: string;
    };
    onShow?: () => void;
    onEdit?: () => void;
    onDelete?: () => void;
    onShare?: () => void;
}

export default function Card({title, subtitle, badge, onShow, onEdit, onDelete, onShare}: CardProps) {
    const swipeableRef = useRef<SwipeableMethods>(null);

    const renderRightActions = () => {
        return (
            <View style={[styles.rightActionContainer, {width: ACTION_WIDTH}]}>
                <Ionicons name="trash-outline" size={28} color="#dd2c00"/>
            </View>
        );
    };

    const handleSwipeOpen = () => {
        if (!onDelete) return;

        Alert.alert(
            t('common.delete'),
            t('common.confirm_delete') + title + " ?",
            [
                {
                    text: t('common.cancel'),
                    onPress: () => {
                        swipeableRef.current?.close();
                    }
                },
                {
                    text: t('common.delete'),
                    onPress: () => {
                        onDelete();
                    }
                }
            ]
        );
    };

    const CardContent = (
        <View style={[styles.card]}>
            <View style={styles.header}>

                <TouchableOpacity
                    style={styles.infoContainer}
                    onPress={(e) => {
                        onShow && onShow();
                    }}
                    activeOpacity={0.6}
                >
                    <View style={styles.infoContainer}>
                        <Text style={[styles.title]} numberOfLines={1}>
                            {title}
                        </Text>


                        {typeof subtitle === 'string' ? (
                            <Text style={styles.subtitle}>{subtitle}</Text>) : (subtitle)}
                    </View>
                </TouchableOpacity>

                <View style={styles.actionsContainer}>
                    {badge && (
                        <View style={[styles.badgeContainer, {backgroundColor: badge.color}]}>
                            <Text style={styles.badgeText}>{badge.text}</Text>
                        </View>
                    )}

                    {onShare && (
                        <TouchableOpacity
                            onPress={(e) => {
                                e.stopPropagation();
                                onShare();
                            }}
                            style={[styles.iconButton, styles.shareButton]}
                        >
                            <Ionicons name="share-social-outline" size={18} color="#FFF"/>
                        </TouchableOpacity>
                    )}

                    {onEdit && (
                        <TouchableOpacity
                            onPress={(e) => {
                                e.stopPropagation();
                                onEdit();
                            }}
                            style={[styles.iconButton, styles.editButton]}
                            hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
                            <Ionicons name="pencil" size={18} color="#FFF"/>
                        </TouchableOpacity>
                    )}
                </View>
            </View>
        </View>
    );

    if (!onDelete) {
        return CardContent;
    }

    return (
        <Swipeable
            ref={swipeableRef}
            renderRightActions={renderRightActions}
            onSwipeableOpen={handleSwipeOpen}
            overshootRight={false}
        >
            {CardContent}
        </Swipeable>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFF',
        borderRadius: 12,
        padding: 16,
        marginVertical: 8,
        shadowColor: "#000",
        shadowOffset: {width: 0, height: 2},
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
        // marginRight: 10,
        paddingRight: 10,
        justifyContent: 'center',
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 4,
    },

    actionsContainer: {
        alignItems: 'flex-end',
        gap: 8,
    },

    badgeContainer: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 4,
        alignSelf: 'flex-start',
        marginBottom: 6,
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
    shareButton: {
        backgroundColor: '#4F46E5',
    },
    rightActionContainer: {
        backgroundColor: 'transparent',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
});