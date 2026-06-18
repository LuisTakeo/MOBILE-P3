import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  ScrollView,
} from 'react-native';
import styles from './GameScreenStyles';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import AttemptsIndicator from '../components/AttemptsIndicator';

export default function GameScreen() {
  const [secretNumber, setSecretNumber] = useState(null);
  const [guess, setGuess] = useState('');
  const [attemptsLeft, setAttemptsLeft] = useState(3);
  const [gameState, setGameState] = useState('PLAYING'); // 'PLAYING' | 'WON' | 'LOST'
  const [feedbackMessage, setFeedbackMessage] = useState('Eu escolhi um número de 0 a 9. Consegue adivinhar?');
  const [feedbackType, setFeedbackType] = useState('info'); // 'info' | 'success' | 'error' | 'warning'
  const [error, setError] = useState('');
  const [previousGuesses, setPreviousGuesses] = useState([]);

  const generateNewNumber = () => {
    const num = Math.floor(Math.random() * 10);
    setSecretNumber(num);
    return num;
  };

  const startNewGame = () => {
    const newNum = generateNewNumber();
    setGuess('');
    setAttemptsLeft(3);
    setGameState('PLAYING');
    setFeedbackMessage('Jogo reiniciado! Adivinhe o novo número de 0 a 9.');
    setFeedbackType('info');
    setError('');
    setPreviousGuesses([]);
    console.log('[DEBUG] Novo número secreto gerado:', newNum);
  };

  useEffect(() => {
    startNewGame();
  }, []);

  function isValidatedGuess() {
    setError('');
    if (guess.trim() === '') {
      setError('Por favor, insira um número.');
      return false;
    }
    const numericGuess = parseInt(guess, 10);
    if (isNaN(numericGuess) || numericGuess < 0 || numericGuess > 9) {
      setError('O palpite deve ser um número entre 0 e 9.');
      return false;
    }
    if (previousGuesses.includes(numericGuess)) {
      setError(`Você já tentou o número ${numericGuess}. Tente outro!`);
      return false;
    }
    return true;
  }

  function handleWonMessage() {
    setGameState('WON');
    setFeedbackMessage('Parabéns! Você acertou o número secreto! 🎉');
    setFeedbackType('success');
  }

  function handleLostMessage() {
    setGameState('LOST');
    setFeedbackMessage('Que pena! Suas chances acabaram. 😢');
    setFeedbackType('error');
  }

  function handleNewGuessMessage(numericGuess, newAttemptsLeft) {
    const hint = numericGuess > secretNumber ? 'menor' : 'maior';
    setFeedbackMessage(
      `Errou! O número secreto é ${hint} que ${numericGuess}.\nRestam ${newAttemptsLeft} ${newAttemptsLeft === 1 ? 'tentativa' : 'tentativas'
      }.`
    );
    setFeedbackType('warning');
  }

  const handleGuessSubmit = () => {
    Keyboard.dismiss();

    setError('');

    if (!isValidatedGuess()) {
      return;
    }
    const numericGuess = parseInt(guess, 10);
    const newAttemptsLeft = attemptsLeft - 1;
    const newGuesses = [...previousGuesses, numericGuess];
    setPreviousGuesses(newGuesses);

    if (numericGuess === secretNumber) {
      setAttemptsLeft(newAttemptsLeft);
      handleWonMessage()
    } else {
      setAttemptsLeft(newAttemptsLeft);
      setGuess('');

      if (newAttemptsLeft <= 0) {
        handleLostMessage()
      } else {
        handleNewGuessMessage(numericGuess, newAttemptsLeft);
      }
    }
  };

  const getFeedbackStyle = () => {
    switch (feedbackType) {
      case 'success':
        return styles.feedbackSuccess;
      case 'error':
        return styles.feedbackError;
      case 'warning':
        return styles.feedbackWarning;
      default:
        return styles.feedbackInfo;
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <Text style={styles.headerSubtitle}>P3 - DESENVOLVIMENTO MOBILE</Text>
            <Text style={styles.headerTitle}>Acerte o Número</Text>
          </View>
          <View style={styles.card}>
            <View style={styles.badgeContainer}>
              {gameState === 'PLAYING' && (
                <View style={styles.secretBadge}>
                  <Text style={styles.secretText}>?</Text>
                </View>
              )}
              {gameState === 'WON' && (
                <View style={[styles.secretBadge, styles.badgeSuccess]}>
                  <Text style={styles.secretText}>{secretNumber}</Text>
                </View>
              )}
              {gameState === 'LOST' && (
                <View style={[styles.secretBadge, styles.badgeError]}>
                  <Text style={styles.secretText}>{secretNumber}</Text>
                </View>
              )}
            </View>

            <View style={[styles.feedbackBox, getFeedbackStyle()]}>
              <Text style={styles.feedbackText}>{feedbackMessage}</Text>
            </View>

            <AttemptsIndicator attemptsLeft={attemptsLeft} />

            {previousGuesses.length > 0 && (
              <View style={styles.historyContainer}>
                <Text style={styles.historyTitle}>Seus palpites:</Text>
                <View style={styles.historyList}>
                  {previousGuesses.map((g, idx) => (
                    <View key={idx} style={styles.historyItem}>
                      <Text style={styles.historyItemText}>{g}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}

            {gameState === 'PLAYING' ? (
              <View style={styles.controls}>
                <CustomInput
                  label="Seu palpite"
                  value={guess}
                  onChangeText={setGuess}
                  placeholder="0 - 9"
                  error={error}
                  editable={gameState === 'PLAYING'}
                />
                <CustomButton
                  title="Chutar número"
                  onPress={handleGuessSubmit}
                />
              </View>
            ) : (
              <View style={styles.controls}>
                {gameState === 'WON' ? (
                  <Text style={styles.statusTextSuccess}>Você acertou! Muito bem!</Text>
                ) : (
                  <Text style={styles.statusTextError}>
                    O número correto era o {secretNumber}. Tente novamente!
                  </Text>
                )}
                <CustomButton
                  title="Jogar Novamente"
                  onPress={startNewGame}
                  style={styles.restartButton}
                />
              </View>
            )}
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

