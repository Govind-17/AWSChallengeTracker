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

export default function LoginScreen() {
    const { theme } = useTheme();
    const navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();
    const { login } = useAuth();

    const [email, setEmail] = useState('');
    const [name, setName] = useState(''); // Simulating name input for now since we don't have a backend
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async () => {
        if (!email || !name) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        setIsLoading(true);
        try {
            await login(email, name);
            navigation.navigate('Profile');
        } catch (e) {
            Alert.alert('Error', 'Failed to login');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <ScreenScrollView>
            <View style={styles.container}>
                <View style={[styles.headerCard, { backgroundColor: theme.backgroundDefault }]}>
                    <ThemedText type="h2" style={{ color: AWSColors.secondary }}>
                        Welcome Back
                    </ThemedText>
                    <ThemedText style={{ color: theme.textSecondary, marginTop: Spacing.sm }}>
                        Log in to continue your AWS learning journey
                    </ThemedText>
                </View>

                <View style={[styles.formCard, { backgroundColor: theme.backgroundDefault }]}>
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

                    <View style={styles.inputContainer}>
                        <ThemedText style={styles.label}>Name</ThemedText>
                        <ThemedText style={[styles.helperText, { color: theme.textSecondary }]}>
                            (For this prototype, enter your name to simulate login)
                        </ThemedText>
                        <TextInput
                            style={[styles.input, { backgroundColor: theme.backgroundSecondary, color: theme.text }]}
                            placeholder="Enter your name"
                            placeholderTextColor={theme.textSecondary}
                            value={name}
                            onChangeText={setName}
                        />
                    </View>

                    <Pressable
                        style={({ pressed }) => [
                            styles.button,
                            { backgroundColor: AWSColors.primary, opacity: pressed || isLoading ? 0.8 : 1 }
                        ]}
                        onPress={handleLogin}
                        disabled={isLoading}
                    >
                        <ThemedText style={styles.buttonText}>
                            {isLoading ? 'Logging In...' : 'Log In'}
                        </ThemedText>
                    </Pressable>

                    <View style={styles.footer}>
                        <ThemedText style={{ color: theme.textSecondary }}>
                            Don't have an account?{' '}
                        </ThemedText>
                        <Pressable onPress={() => navigation.navigate('Signup' as any)}>
                            <ThemedText style={{ color: AWSColors.accent, fontWeight: '600' }}>
                                Sign Up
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
    helperText: {
        fontSize: 12,
        marginBottom: Spacing.xs,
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
