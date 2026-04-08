'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './Header';
import MessageCard from './MessageCard';
import DropZone from './DropZone';
import { scenarios } from '@/data/scenarios';

type Category = 'balas' | 'abaikan' | 'lapor';

const TOTAL_CARDS = scenarios.length;
const POINTS_CORRECT = 10;
const MAX_HEARTS = 3;

export default function Game() {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [hearts, setHearts] = useState(MAX_HEARTS);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isGameWon, setIsGameWon] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [completedCards, setCompletedCards] = useState<number[]>([]);
  const [droppedCategory, setDroppedCategory] = useState<Category | null>(null);
  const [hoveredZone, setHoveredZone] = useState<Category | null>(null);

  const currentCard = scenarios[currentCardIndex];

  const handleDrop = useCallback((category: Category) => {
    if (!currentCard || isGameOver || isGameWon) return;

    const isCorrect = category === currentCard.correct;

    if (isCorrect) {
      setScore(prev => prev + POINTS_CORRECT);
      setFeedback({ type: 'success', message: 'Benar! +10 poin!' });
      setCompletedCards(prev => [...prev, currentCard.id]);
      
      setTimeout(() => {
        if (currentCardIndex + 1 >= TOTAL_CARDS) {
          setIsGameWon(true);
        } else {
          setCurrentCardIndex(prev => prev + 1);
        }
        setFeedback(null);
        setDroppedCategory(null);
      }, 1000);
    } else {
      setHearts(prev => {
        const newHearts = prev - 1;
        if (newHearts <= 0) {
          setIsGameOver(true);
        }
        return newHearts;
      });
      setFeedback({ 
        type: 'error', 
        message: currentCard.explanation 
      });
      setDroppedCategory(category);
      
      setTimeout(() => {
        if (hearts - 1 > 0) {
          setCurrentCardIndex(prev => prev + 1);
        }
        setFeedback(null);
        setDroppedCategory(null);
      }, 1500);
    }
  }, [currentCard, currentCardIndex, hearts, isGameOver, isGameWon]);

  const handleCardDragEnd = useCallback((x: number, y: number) => {
    let selectedCategory: Category | null = null;
    
    // Detect which bin based on drag direction and position
    // Left side = balas (green), Right side = laporkan (red), Bottom = abaikan (gray)
    if (x < -50 && y < 100) {
      selectedCategory = 'balas';
    } else if (x > 50 && y < 100) {
      selectedCategory = 'lapor';
    } else if (y > 80) {
      selectedCategory = 'abaikan';
    }
    
    if (selectedCategory) {
      handleDrop(selectedCategory);
    }
  }, [handleDrop]);

  const handleRestart = useCallback(() => {
    setCurrentCardIndex(0);
    setScore(0);
    setHearts(MAX_HEARTS);
    setIsGameOver(false);
    setIsGameWon(false);
    setFeedback(null);
    setCompletedCards([]);
    setDroppedCategory(null);
  }, []);

  if (isGameOver) {
    return (
      <div className="flex flex-col items-center justify-center gap-6 p-6 h-full">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <h2 className="text-2xl font-bold text-[#f87171] mb-2">Game Over!</h2>
          <p className="text-[#a0a0a0] mb-4">Yuk coba lagi!</p>
          <p className="text-4xl font-bold text-[#e8e8e8] mb-6">Skor: {score}</p>
        </motion.div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleRestart}
          className="px-8 py-3 bg-[#4ade80] text-[#1a1a2e] font-semibold rounded-card"
        >
          Main Lagi
        </motion.button>
      </div>
    );
  }

  if (isGameWon) {
    return (
      <div className="flex flex-col items-center justify-center gap-6 p-6 h-full">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: 2, duration: 0.5 }}
            className="text-6xl mb-4"
          >
            🎉
          </motion.div>
          <h2 className="text-2xl font-bold text-[#4ade80] mb-2">Selamat!</h2>
          <p className="text-[#a0a0a0] mb-4">Kamu sudah belajar etika digital!</p>
          <p className="text-4xl font-bold text-[#e8e8e8] mb-6">Skor: {score}</p>
        </motion.div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleRestart}
          className="px-8 py-3 bg-[#4ade80] text-[#1a1a2e] font-semibold rounded-card"
        >
          Main Lagi
        </motion.button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <Header 
        score={score} 
        hearts={hearts} 
        progress={completedCards.length}
        total={TOTAL_CARDS}
      />

      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentCard.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            >
              <MessageCard
                message={currentCard.message}
                onDragEnd={handleCardDragEnd}
                isCorrect={
                  feedback?.type === 'success' ? true : 
                  feedback?.type === 'error' ? false : 
                  null
                }
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="flex gap-2 p-4 pt-0">
        <DropZone 
          type="balas"
          label="Balas"
          icon="message"
          isHovered={hoveredZone === 'balas'}
          onHover={(hovering) => setHoveredZone(hovering ? 'balas' : null)}
        />
        <DropZone 
          type="abaikan"
          label="Abaikan"
          icon="x"
          isHovered={hoveredZone === 'abaikan'}
          onHover={(hovering) => setHoveredZone(hovering ? 'abaikan' : null)}
        />
        <DropZone 
          type="lapor"
          label="Lapor"
          icon="flag"
          isHovered={hoveredZone === 'lapor'}
          onHover={(hovering) => setHoveredZone(hovering ? 'lapor' : null)}
        />
      </div>

      <AnimatePresence>
        {feedback && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`
              absolute bottom-32 left-1/2 -translate-x-1/2 
              px-4 py-2 rounded-card text-center
              ${feedback.type === 'success' 
                ? 'bg-[#4ade80]/20 border border-[#4ade80]' 
                : 'bg-[#f87171]/20 border border-[#f87171]'}
            `}
          >
            <p className={`
              text-sm font-medium
              ${feedback.type === 'success' ? 'text-[#4ade80]' : 'text-[#f87171]'}
            `}>
              {feedback.message}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}