import { StyleSheet, View, Image, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { Text } from 'react-native';
import { Play, Pause, AlertCircle } from 'lucide-react-native';
import { useEffect, useState, useRef } from 'react';
import { Audio, AVPlaybackStatus, InterruptionModeIOS, InterruptionModeAndroid } from 'expo-av';

let playbackInstance: Audio.Sound | null = null;

export default function RadioScreen() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1.0);
  const [isBuffering, setIsBuffering] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const retryTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    (async () => {
      try {
        await Audio.setAudioModeAsync({
          allowsRecordingIOS: false,
          interruptionModeIOS: InterruptionModeIOS.DoNotMix,
          playsInSilentModeIOS: true,
          interruptionModeAndroid: InterruptionModeAndroid.DoNotMix,
          shouldDuckAndroid: true,
          staysActiveInBackground: true,
          playThroughEarpieceAndroid: false
        });

        if (!playbackInstance) {
          await loadAudio();
        } else {
          setIsLoading(false);
        }
      } catch (e) {
        console.log(e);
        setError('Failed to initialize audio. Please try again.');
      }
    })();

    return () => {
      if (playbackInstance) {
        playbackInstance.unloadAsync();
        playbackInstance = null;
      }
      if (retryTimeout.current) {
        clearTimeout(retryTimeout.current);
      }
    };
  }, []);

  const loadAudio = async () => {
    try {
      const newInstance = new Audio.Sound();
      const source = {
        uri: 'https://stat1.dclm.org/radio/8000/live'
      };

      const status = {
        shouldPlay: isPlaying,
        volume
      };

      newInstance.setOnPlaybackStatusUpdate(onPlaybackStatusUpdate);
      await newInstance.loadAsync(source, status, false);
      playbackInstance = newInstance;
      setIsLoading(false);
      setError(null);
    } catch (e) {
      console.log(e);
      setIsLoading(false);
      setError('Failed to load stream. Please try again.');
      retryTimeout.current = setTimeout(() => {
        loadAudio();
      }, 5000);
    }
  };

  const onPlaybackStatusUpdate = (status: AVPlaybackStatus) => {
    if (status.isLoaded) {
      setIsBuffering(status.isBuffering);
    } else {
      setIsBuffering(false);
      if (!status.isLoaded) {
        setError('Stream error. Attempting to reconnect...');
        retryTimeout.current = setTimeout(() => {
          loadAudio();
        }, 5000);
      }
    }
  };

  const handlePlayPause = async () => {
    if (!playbackInstance) return;

    try {
      if (isPlaying) {
        await playbackInstance.pauseAsync();
      } else {
        await playbackInstance.playAsync();
      }
      setIsPlaying(!isPlaying);
    } catch (e) {
      console.log('Play/pause error:', e);
      setError('Playback error. Trying to recover...');
      retryTimeout.current = setTimeout(() => {
        loadAudio();
      }, 5000);
    }
  };

  return (
    <View style={styles.container}>
      <Image
        style={styles.albumCover}
        source={{ uri: 'https://dclmcloud.s3.amazonaws.com/img/dclm_radio.png' }}
      />
      <Text style={styles.title}>Live Worship Radio</Text>
      <Text style={styles.subtitle}>24/7 Worship Messages</Text>

      {error && (
        <View style={styles.errorContainer}>
          <AlertCircle size={24} color="#ff0000" />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      <TouchableOpacity
        style={styles.playButton}
        onPress={handlePlayPause}
        disabled={isLoading}
      >
        {isLoading ? (
          <ActivityIndicator size="large" color="#1a1b4b" />
        ) : isPlaying ? (
          <Pause size={48} color="#1a1b4b" />
        ) : (
          <Play size={48} color="#1a1b4b" />
        )}
      </TouchableOpacity>

      {isBuffering && (
        <Text style={styles.bufferingText}>Buffering...</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  albumCover: {
    width: 250,
    height: 250,
    borderRadius: 125,
    marginBottom: 30,
  },
  title: {
    fontFamily: 'Inter-Bold',
    fontSize: 24,
    color: '#1a1b4b',
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: '#666',
    marginBottom: 40,
  },
  playButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  bufferingText: {
    marginTop: 20,
    color: '#666',
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    padding: 10,
    backgroundColor: '#ffe6e6',
    borderRadius: 8,
  },
  errorText: {
    color: '#ff0000',
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    marginLeft: 8,
  },
});
