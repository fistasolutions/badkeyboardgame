"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LEVELS, Level } from '@/lib/levels';
import { useBrokenKeyboard } from '@/hooks/useBrokenKeyboard';
import IdePane from './IdePane';
import ChatPane from './ChatPane';
import { Trophy, DollarSign, AlertTriangle, RefreshCw } from 'lucide-react';

export default function GameEngine() {
    const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
    const [userCode, setUserCode] = useState('');
    const [salary, setSalary] = useState(0);
    const [gameState, setGameState] = useState<'playing' | 'levelComplete' | 'gameOver'>('playing');

    const currentLevel = LEVELS[currentLevelIndex];

    // Salary decay effect
    useEffect(() => {
        if (gameState !== 'playing') return;

        // Set initial salary for the level if just started
        if (userCode.length === 0 && salary === 0) {
            setSalary(currentLevel.salary);
        }

        const interval = setInterval(() => {
            setSalary(prev => Math.max(0, prev - 100));
        }, 1000);

        return () => clearInterval(interval);
    }, [gameState, currentLevel, userCode.length, salary]);

    // Input Handling
    const handleInput = useCallback((char: string) => {
        if (gameState !== 'playing') return;
        setUserCode(prev => prev + char);
    }, [gameState]);

    const handleBackspace = useCallback(() => {
        if (gameState !== 'playing') return;
        setUserCode(prev => prev.slice(0, -1));
    }, [gameState]);

    const handleEnter = useCallback(() => {
        if (gameState !== 'playing') return;
        setUserCode(prev => prev + '\n');
    }, [gameState]);

    const { lastBrokenKey } = useBrokenKeyboard({
        brokenKeys: currentLevel.brokenKeys,
        failureRate: currentLevel.failureRate,
        scrambleChance: currentLevel.scrambleChance,
        onInput: handleInput,
        onBackspace: handleBackspace,
        onEnter: handleEnter,
    });

    // Check for completion
    useEffect(() => {
        // Normalize strings for comparison (ignore whitespace differences to be lenient)
        const normalize = (str: string) => str.replace(/\s+/g, '').trim();

        if (normalize(userCode) === normalize(currentLevel.codeSnippet)) {
            setGameState('levelComplete');
        }
    }, [userCode, currentLevel]);

    const nextLevel = () => {
        if (currentLevelIndex + 1 < LEVELS.length) {
            setCurrentLevelIndex(prev => prev + 1);
            setUserCode('');
            setSalary(LEVELS[currentLevelIndex + 1].salary); // Reset to next level base salary
            setGameState('playing');
        } else {
            setGameState('gameOver');
        }
    };

    return (
        <div className="flex h-screen w-screen bg-black text-white overflow-hidden">
            {/* Left Pane: IDE */}
            <div className="w-1/2 h-full border-r border-gray-800 relative">
                <IdePane code={userCode} lastBrokenKey={lastBrokenKey} />

                {/* Salary Ticker Overlay */}
                <div className="absolute top-4 right-4 bg-green-900/80 text-green-400 px-4 py-2 rounded-lg font-mono font-bold flex items-center shadow-lg border border-green-700/50 backdrop-blur-sm">
                    <DollarSign className="w-4 h-4 mr-1" />
                    {salary.toLocaleString()}
                    <span className="text-xs text-green-600 ml-2">/yr</span>
                </div>

                {/* Broken Keys Warning */}
                <div className="absolute bottom-4 left-4 bg-red-900/80 text-red-400 px-3 py-1 rounded text-xs font-mono flex items-center border border-red-700/50 backdrop-blur-sm">
                    <AlertTriangle className="w-3 h-3 mr-2" />
                    BROKEN: {currentLevel.brokenKeys.join(', ').toUpperCase()}
                </div>
            </div>

            {/* Right Pane: Chat */}
            <div className="w-1/2 h-full relative">
                <ChatPane
                    targetCode={currentLevel.codeSnippet}
                    levelTitle={currentLevel.title}
                    levelDescription={currentLevel.description}
                />
            </div>

            {/* Level Complete Modal */}
            <AnimatePresence>
                {gameState === 'levelComplete' && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50"
                    >
                        <motion.div
                            initial={{ scale: 0.8, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            className="bg-[#1e1e1e] border border-green-500/30 p-8 rounded-2xl max-w-md w-full text-center shadow-2xl"
                        >
                            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Trophy className="w-8 h-8 text-green-400" />
                            </div>
                            <h2 className="text-3xl font-bold text-white mb-2">Offer Received!</h2>
                            <p className="text-gray-400 mb-6">You passed the technical interview.</p>

                            <div className="bg-black/50 rounded-lg p-4 mb-6">
                                <p className="text-sm text-gray-500 uppercase tracking-wider mb-1">Starting Salary</p>
                                <p className="text-4xl font-bold text-green-400">${salary.toLocaleString()}</p>
                            </div>

                            <button
                                onClick={nextLevel}
                                className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-3 px-6 rounded-xl transition-colors flex items-center justify-center"
                            >
                                Next Interview <RefreshCw className="w-4 h-4 ml-2" />
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Game Over Modal (Win) */}
            <AnimatePresence>
                {gameState === 'gameOver' && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50"
                    >
                        <motion.div
                            initial={{ scale: 0.8, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            className="bg-gradient-to-br from-gray-900 to-black border border-yellow-500/30 p-10 rounded-3xl max-w-lg w-full text-center shadow-2xl"
                        >
                            <div className="w-20 h-20 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Trophy className="w-10 h-10 text-yellow-400" />
                            </div>
                            <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 mb-4">HIRED!</h2>
                            <p className="text-gray-300 mb-8 text-lg">You survived the gauntlet. Welcome to the team.</p>

                            <div className="bg-white/5 rounded-xl p-6 mb-8 border border-white/10">
                                <p className="text-sm text-gray-500 uppercase tracking-wider mb-2">Final Offer</p>
                                <p className="text-5xl font-bold text-green-400">${salary.toLocaleString()}</p>
                            </div>

                            <button
                                onClick={() => window.location.reload()}
                                className="w-full bg-white text-black hover:bg-gray-200 font-bold py-4 px-6 rounded-xl transition-colors"
                            >
                                Play Again
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
