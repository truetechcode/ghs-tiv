import React, { useState } from 'react';
import { StyleSheet, View, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Text, TextInput } from 'react-native';
import { router } from 'expo-router';
import { useHymns } from '../../Store/Contexts/HymnsContext';

const ITEMS_PER_PAGE = 20;

export default function SongsScreen() {
  const { searchResults, searchQuery, setSearchQuery, hymns } = useHymns();
  const [page, setPage] = useState(0);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const loadMore = () => {
    if (isLoadingMore) return;
    setIsLoadingMore(true);
    // Simulate loading more items
    setTimeout(() => {
      setPage(prevPage => prevPage + 1);
      setIsLoadingMore(false);
    }, 500);
  };

  const renderItem = ({ item, index }: { item: string; index: number }) => {
    const hymn = hymns.find(h => h.title === item);

    return (
      <TouchableOpacity
        style={styles.songItem}
        onPress={() => router.push(`/songs/${hymn.id.toString()}`)}
      >
        <Text style={styles.songTitle}>{item}</Text>
      </TouchableOpacity>
    );
  };

  const renderFooter = () => {
    if (!isLoadingMore) return null;
    return (
      <View style={styles.footer}>
        <ActivityIndicator size="small" color="#1a1b4b" />
      </View>
    );
  };

  const visibleResults = searchResults.slice(0, (page + 1) * ITEMS_PER_PAGE);

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search hymns..."
          placeholderTextColor="#666"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <FlatList
        data={visibleResults}
        renderItem={renderItem}
        keyExtractor={(item, index) => `${item}-${index}`}
        contentContainerStyle={styles.list}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={
          visibleResults.length === 0 ? (
            <Text style={styles.emptyText}>No hymns found</Text>
          ) : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  searchContainer: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  searchInput: {
    fontFamily: 'Inter-Regular',
    backgroundColor: '#f5f5f5',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
  },
  list: {
    padding: 16,
  },
  songItem: {
    backgroundColor: '#1a1b4b',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  songTitle: {
    fontFamily: 'Inter-SemiBold',
    color: '#fff',
    fontSize: 16,
  },
  footer: {
    paddingVertical: 20,
    borderTopWidth: 1,
    borderColor: '#eee',
  },
  emptyText: {
    fontFamily: 'Inter-Regular',
    color: '#666',
    textAlign: 'center',
    marginTop: 20,
  },
});
