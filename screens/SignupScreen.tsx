import React, { useState } from 'react';
import { View, TextInput, Pressable, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ScreenScrollView } from '@/components/ScreenScrollView';
import { ThemedText } from '@/components/ThemedText';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, BorderRadius, AWSColors } from '@/constants/theme';
import { useAuth } from '@/contexts/AuthContext';
import { ProfileStackParamList } from '@/navigation/ProfileStackNavigator';

export default function SignupScreen() {
    const { theme } = useTheme();
    const navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();
    const { signup } = useAuth();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSignup = async () => {
        if (!email || !name) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        setIsLoading(true);
        try {
            await signup(email, name);
            navigation.navigate('Profile');
        } catch (e) {
            Alert.alert('Error', 'Failed to sign up');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <ScreenScrollView>
            <View style={styles.container}>
                <View style={[styles.headerCard, { backgroundColor: theme.backgroundDefault }]}>
                    <ThemedText type="h2" style={{ color: AWSColors.secondary }}>
                        Create Account
                    </ThemedText>
                    <ThemedText style={{ color: theme.textSecondary, marginTop: Spacing.sm }}>
                        Join the challenge and track your progress
                    </ThemedText>
                </View>

                <View style={[styles.formCard, { backgroundColor: theme.backgroundDefault }]}>
                    <View style={styles.inputContainer}>
                        <ThemedText style={styles.label}>Full Name</ThemedText>
                        <TextInput
                            style={[styles.input, { backgroundColor: theme.backgroundSecondary, color: theme.text }]}
                            placeholder="Enter your name"
                            placeholderTextColor={theme.textSecondary}
                            value={name}
                            onChangeText={setName}
                        />
                    </View>

                    <View style={styles.inputContainer}>
                        <ThemedText style={styles.label}>Email</ThemedText>
                        <TextInput
                            style={[styles.input, { backgroundColor: theme.backgroundSecondary, color: theme.text }]}
                            placeholder="Enter your email"
                            placeholderTextColor={theme.textSecondary}
                            value={email}
                            onChangeText={setEmail}
                            autoCapitalize="none"
                            keyboardType="email-address"
                        />
                    </View>

                    <Pressable
                        style={({ pressed }) => [
                            styles.button,
                            { backgroundColor: AWSColors.primary, opacity: pressed || isLoading ? 0.8 : 1 }
                        ]}
                        onPress={handleSignup}
                        disabled={isLoading}
                    >
                        <ThemedText style={styles.buttonText}>
                            {isLoading ? 'Creating Account...' : 'Sign Up'}
                        </ThemedText>
                    </Pressable>

                    <View style={styles.footer}>
                        <ThemedText style={{ color: theme.textSecondary }}>
                            Already have an account?{' '}
                        </ThemedText>
                        <Pressable onPress={() => navigation.navigate('Login' as any)}>
                            <ThemedText style={{ color: AWSColors.accent, fontWeight: '600' }}>
                                Log In
                            </ThemedText>
                        </Pressable>
                    </View>
                </View>
            </View>
        </ScreenScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: Spacing.lg,
    },
    headerCard: {
        padding: Spacing.xl,
        borderRadius: BorderRadius.md,
        alignItems: 'center',
        marginBottom: Spacing.lg,
    },
    formCard: {
        padding: Spacing.xl,
        borderRadius: BorderRadius.md,
    },
    inputContainer: {
        marginBottom: Spacing.lg,
    },
    label: {
        marginBottom: Spacing.xs,
        fontWeight: '500',
    },
    input: {
        height: Spacing.inputHeight,
        borderRadius: BorderRadius.sm,
        paddingHorizontal: Spacing.md,
        fontSize: 16,
    },
    button: {
        height: Spacing.buttonHeight,
        borderRadius: BorderRadius.sm,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: Spacing.sm,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: Spacing.lg,
    },
});
