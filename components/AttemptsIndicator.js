import React from 'react';
import { View, Text } from 'react-native';
import styles from './AttemptsIndicatorStyles';

export default function AttemptsIndicator({ attemptsLeft, totalAttempts = 3 }) {
  const getBarColor = () => {
    if (attemptsLeft >= 3) return '#10b981';
    if (attemptsLeft === 2) return '#f59e0b';
    return '#ef4444';
  };

  const barColor = getBarColor();

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Tentativas restantes:</Text>
      <View style={styles.barsContainer}>
        {Array.from({ length: totalAttempts }).map((_, index) => {
          const isActive = index < attemptsLeft;
          return (
            <View
              key={index}
              style={[
                styles.bar,
                isActive
                  ? { backgroundColor: barColor, borderColor: barColor, shadowColor: barColor }
                  : styles.barInactive,
              ]}
            />
          );
        })}
      </View>
    </View>
  );
}

