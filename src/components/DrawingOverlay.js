import React from 'react';
import Svg, { Path } from 'react-native-svg';
import { styles } from '../styles/styles';

export default function DrawingOverlay({
  drawingPaths,
  currentPath,
  strokeColor,
}) {
  return (
    <Svg pointerEvents="none" style={styles.drawingOverlay}>
      {drawingPaths.map((pathObj, index) => (
        <Path
          key={index}
          d={pathObj.path}
          stroke={pathObj.color}
          strokeWidth={4}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
      {currentPath.length > 0 && (
        <Path
          d={currentPath}
          stroke={strokeColor}
          strokeWidth={4}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </Svg>
  );
}
