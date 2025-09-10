import React from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';
import { styles } from '../styles/styles';
import { formatTime } from '../utils/formatTime';

export default function CommentsList({ comments, onSeek }) {
  return (
    <>
      <Text style={styles.sectionTitle}>Comments ({comments.length})</Text>
      <ScrollView style={styles.commentsList}>
        {comments.length === 0 ? (
          <Text style={styles.noCommentsText}>
            No comments yet. Be the first to add one!
          </Text>
        ) : (
          comments.map(comment => (
            <TouchableOpacity
              key={comment.id}
              style={styles.commentItem}
              onPress={() => onSeek(comment.timestamp)}
            >
              <Image
                source={{ uri: 'https://i.pravatar.cc/100' }}
                style={styles.avatar}
              />
              <View style={{ flex: 1 }}>
                <Text style={styles.commentTimestamp}>
                  {formatTime(comment.timestamp)}
                </Text>
                <Text style={styles.commentText}>{comment.text}</Text>
                <Text style={styles.replyText}>Reply</Text>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </>
  );
}
