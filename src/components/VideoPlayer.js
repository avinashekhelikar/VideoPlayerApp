import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import Video from 'react-native-video';
import Svg from 'react-native-svg';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { styles } from '../styles/styles';
import { formatTime } from '../utils/formatTime';
import useAsyncStorage from '../hooks/useAsyncStorage';

import DrawingOverlay from './DrawingOverlay';
import Seekbar from './Seekbar';
import CommentsList from './CommentsList';
import CommentInput from './CommentInput';

const VIDEO_URL =
  'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4';

export default function VideoPlayer() {
  const insets = useSafeAreaInsets();
  const videoRef = useRef(null);

  const [videoState, setVideoState] = useState({
    currentTime: 0,
    duration: 0,
    paused: true,
  });

  const [comments, setComments] = useAsyncStorage('frameio_comments', []);
  const [drawingPaths, setDrawingPaths] = useAsyncStorage(
    'frameio_drawings',
    [],
  );
  const [currentPath, setCurrentPath] = useState('');
  const [isDrawingMode, setIsDrawingMode] = useState(false);
  const [strokeColor, setStrokeColor] = useState('red');
  const [isLoading, setIsLoading] = useState(true);
  const [commentAnchor, setCommentAnchor] = useState(null);

  const onProgress = data => {
    setVideoState(prev => ({ ...prev, currentTime: data.currentTime }));
  };

  const onEnd = () => {
    setVideoState(prev => ({ ...prev, paused: true, currentTime: 0 }));
    if (videoRef.current) videoRef.current.seek(0);
  };

  const onLoad = data => {
    setVideoState(prev => ({ ...prev, duration: data.duration }));
    setIsLoading(false);
  };

  const togglePlayback = () => {
    setVideoState(prev => ({ ...prev, paused: !prev.paused }));
  };

  const seekToTime = timestamp => {
    if (!videoRef.current) return;
    videoRef.current.seek(timestamp);
    setVideoState(prev => ({ ...prev, paused: false, currentTime: timestamp }));
  };

  const drawGesture = Gesture.Pan()
    .enabled(isDrawingMode)
    .onBegin(e => setCurrentPath(`M${e.x},${e.y}`))
    .onUpdate(e =>
      setCurrentPath(prev =>
        prev ? `${prev} L${e.x},${e.y}` : `M${e.x},${e.y}`,
      ),
    )
    .onEnd(() => {
      if (currentPath.length > 0) {
        setDrawingPaths([
          ...drawingPaths,
          { path: currentPath, color: strokeColor },
        ]);
      }
      setCurrentPath('');
    });

  return (
    <View style={[styles.videoContainer, { paddingTop: insets.top }]}>
      <GestureDetector gesture={drawGesture}>
        <View style={styles.videoWrapper}>
          {isLoading && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#007AFF" />
              <Text style={styles.loadingText}>Loading video...</Text>
            </View>
          )}

          <Video
            ref={videoRef}
            source={{ uri: VIDEO_URL }}
            style={[styles.videoPlayer, { opacity: isLoading ? 0 : 1 }]}
            resizeMode="contain"
            onProgress={onProgress}
            onLoad={onLoad}
            onEnd={onEnd}
            paused={videoState.paused}
          />

          <DrawingOverlay
            drawingPaths={drawingPaths}
            currentPath={currentPath}
            strokeColor={strokeColor}
          />
        </View>
      </GestureDetector>

      <View style={styles.videoControls}>
        <TouchableOpacity onPress={togglePlayback} style={styles.controlButton}>
          <Text style={styles.controlText}>
            {videoState.paused ? '▶️' : '⏸'}
          </Text>
        </TouchableOpacity>
        <Text style={styles.timestampText}>
          {formatTime(videoState.currentTime)} /{' '}
          {formatTime(videoState.duration)}
        </Text>
      </View>

      <Seekbar
        progress={videoState.currentTime / (videoState.duration || 1)}
        onSeek={seekToTime}
      />

      <View style={styles.contentContainer}>
        <CommentsList comments={comments} onSeek={seekToTime} />
        <CommentInput
          isDrawingMode={isDrawingMode}
          setIsDrawingMode={setIsDrawingMode}
          strokeColor={strokeColor}
          setStrokeColor={setStrokeColor}
          setDrawingPaths={setDrawingPaths}
          addComment={text =>
            setComments([
              ...comments,
              {
                id: Date.now().toString(),
                text,
                timestamp: videoState.currentTime,
              },
            ])
          }
        />
      </View>
    </View>
  );
}
