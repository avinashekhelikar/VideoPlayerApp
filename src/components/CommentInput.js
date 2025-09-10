import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text } from 'react-native';
import { styles } from '../styles/styles';

export default function CommentInput({
  isDrawingMode,
  setIsDrawingMode,
  strokeColor,
  setStrokeColor,
  setDrawingPaths,
  addComment,
}) {
  const [text, setText] = useState('');

  return (
    <View style={styles.inputContainer}>
      <TextInput
        style={styles.textInput}
        placeholder="Write your comment here..."
        placeholderTextColor="#888"
        multiline
        value={text}
        onChangeText={setText}
      />

      <View style={styles.actionButtons}>
        <TouchableOpacity
          onPress={() => setIsDrawingMode(!isDrawingMode)}
          style={[
            styles.actionButton,
            isDrawingMode && styles.drawingActiveButton,
          ]}
        >
          <Text style={styles.actionButtonText}>✏️</Text>
        </TouchableOpacity>

        {isDrawingMode && (
          <>
            <TouchableOpacity
              onPress={() => setStrokeColor('red')}
              style={[styles.colorButton, { backgroundColor: 'red' }]}
            />
            <TouchableOpacity
              onPress={() => setStrokeColor('green')}
              style={[styles.colorButton, { backgroundColor: 'green' }]}
            />
            <TouchableOpacity
              onPress={() => setStrokeColor('blue')}
              style={[styles.colorButton, { backgroundColor: 'blue' }]}
            />
            <TouchableOpacity
              onPress={() => setDrawingPaths([])}
              style={[styles.actionButton, styles.clearButton]}
            >
              <Text style={styles.actionButtonText}>🗑️</Text>
            </TouchableOpacity>
          </>
        )}

        <TouchableOpacity
          onPress={() => {
            if (text.trim() !== '') {
              addComment(text);
              setText('');
            }
          }}
          style={styles.commentButton}
        >
          <Text style={styles.commentButtonText}>Comment</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
