import React, {useEffect} from 'react';
import { View, Image, StyleSheet, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AWSColors } from '@/constants/theme';

export default function SplashScreen() {
  const navigation = useNavigation<any>();
  useEffect(() => {
    const t = setTimeout(() => {
      // navigate to dashboard (root)
      navigation.replace('Main');
    }, 1800);
    return () => clearTimeout(t);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Image source={require('../assets/images/icon.png')} style={styles.logo} />
      <Text style={styles.title}>AWS Challenge Tracker</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    backgroundColor: AWSColors.primary,
    justifyContent:'center',
    alignItems:'center'
  },
  logo: { width:96, height:96, marginBottom:16, tintColor: '#fff' },
  title: { color:'#fff', fontSize:20, fontWeight:'700' }
});
