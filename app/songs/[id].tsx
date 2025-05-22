import { StyleSheet, View, ScrollView } from 'react-native';
import { Text } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useHymns } from '../../Store/Contexts/HymnsContext';
import { useEffect } from 'react';

export default function SongScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { hymns } = useHymns();
  const hymn = hymns.find(h => h.id.toString() === id);
  const router = useRouter();

  useEffect(() => {
    if (hymn) {
      router.setParams({ title: hymn.title });
    }
  }, [hymn?.title]);

  if (!hymn) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Hymn not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.tune}>{hymn.tune}</Text>
        {hymn.song.map((verse, index) => (
          <Text key={index} style={styles.verse}>
            {verse}
          </Text>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 20,
  },
  tune: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: '#666',
    fontStyle: 'italic',
    marginBottom: 20,
    textAlign: 'center',
  },
  verse: {
    fontFamily: 'Inter-Regular',
    fontSize: 18,
    lineHeight: 28,
    marginBottom: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontFamily: 'Inter-Regular',
    color: '#666',
  },
});
