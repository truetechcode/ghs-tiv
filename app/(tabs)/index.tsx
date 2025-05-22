import { StyleSheet, View, ImageBackground, TouchableOpacity } from 'react-native';
import { Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Music } from 'lucide-react-native';
import hymnsBackground from '../../assets/hymns.jpg'; // Adjust path as needed

export default function HomeScreen() {
  return (
    <ImageBackground
      source={hymnsBackground}
      style={styles.background}
    >
      <View style={styles.overlay} />
      <View style={styles.content}>
        <Text style={styles.title}>AtsamALohoUDedoo</Text>
        <Text style={styles.subtitle}>Worship Through Songs & Radio</Text>

        <View style={styles.menuContainer}>
          <TouchableOpacity
            style={styles.menuButton}
            onPress={() => router.push('/songs')}
          >
            <LinearGradient
              colors={['#1a1b4b', '#2d2f7f']}
              style={styles.gradient}
            >
              <Music size={40} color="#fff" style={styles.icon} />
              <Text style={styles.buttonText}>Browse Hymns</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontFamily: 'Inter-Bold',
    fontSize: 32,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 50,
    opacity: 0.8,
  },
  menuContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    paddingHorizontal: 20,
  },
  menuButton: {
    width: 150,
    height: 150,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 15,
  },
  icon: {
    marginBottom: 10,
  },
  buttonText: {
    fontFamily: 'Inter-SemiBold',
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
  },
});
