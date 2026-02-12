import React, { useState } from 'react';
import {
    View,
    Text,
    Modal,
    StyleSheet,
    TouchableOpacity,
    Alert,
    TextInput,
    ActivityIndicator
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { inviteUserToWishlist } from '@/app/api/wishlist';

interface InviteModalProps {
    visible: boolean;
    onClose: () => void;
    wishlistUuid: string;
}

export default function InviteModal({ visible, onClose, wishlistUuid }: InviteModalProps) {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSend = async () => {
        if (!email.includes('@') || !email.includes('.')) {
            Alert.alert("Email non valide.");
            return;
        }

        setLoading(true);
        try {
            await inviteUserToWishlist(wishlistUuid, email);

            Alert.alert("Envoyé !", `Invitation envoyée à ${email}`);
            setEmail('');
            onClose();
        } catch (error: any) {
            console.error(error);
            Alert.alert("Erreur", "Impossible d'envoyer l'invitation.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <View style={styles.centeredView}>
                <View style={styles.modalView}>

                    <View style={styles.header}>
                        <Text style={styles.modalTitle}>Inviter un ami</Text>
                        <TouchableOpacity onPress={onClose}>
                            <Ionicons name="close" size={24} color="#999" />
                        </TouchableOpacity>
                    </View>

                    <Text style={styles.description}>
                        Saisis lemail de la personne. Elle recevra un lien pour rejoindre cette liste.
                    </Text>

                    {/* Champ Input */}
                    <TextInput
                        style={styles.input}
                        placeholder="exemple@email.com"
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />

                    {/* Bouton Envoyer */}
                    <TouchableOpacity
                        style={[styles.button, loading && styles.buttonDisabled]}
                        onPress={handleSend}
                        disabled={loading}
                    >
                        {loading ? (
                            <ActivityIndicator color="#FFF" />
                        ) : (
                            <Text style={styles.textStyle}>Envoyer linvitation</Text>
                        )}
                    </TouchableOpacity>

                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modalView: {
        width: '90%',
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 25,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    description: {
        fontSize: 14,
        color: '#666',
        marginBottom: 20,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 10,
        padding: 12,
        fontSize: 16,
        marginBottom: 20,
        backgroundColor: '#f9f9f9'
    },
    button: {
        borderRadius: 10,
        padding: 14,
        elevation: 2,
        backgroundColor: '#4F46E5', // Couleur violette
        alignItems: 'center',
    },
    buttonDisabled: {
        backgroundColor: '#a5a5f2',
    },
    textStyle: {
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',
        fontSize: 16
    },
});