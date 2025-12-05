import { useState, useCallback, useEffect } from 'react';

interface UseBrokenKeyboardProps {
    brokenKeys: string[];
    failureRate: number;
    scrambleChance: number;
    onInput: (char: string) => void;
    onBackspace: () => void;
    onEnter: () => void;
}

export const useBrokenKeyboard = ({
    brokenKeys,
    failureRate,
    scrambleChance,
    onInput,
    onBackspace,
    onEnter,
}: UseBrokenKeyboardProps) => {
    const [lastBrokenKey, setLastBrokenKey] = useState<string | null>(null);

    const handleKeyDown = useCallback(
        (e: KeyboardEvent) => {
            // Prevent default browser actions for game keys
            if (['Tab', 'Alt'].includes(e.key)) {
                e.preventDefault();
                return;
            }

            // Handle Backspace
            if (e.key === 'Backspace') {
                onBackspace();
                return;
            }

            // Handle Enter
            if (e.key === 'Enter') {
                onEnter();
                return;
            }

            // Ignore non-character keys (Shift, Ctrl, etc.)
            if (e.key.length > 1) return;

            const key = e.key;
            const isBroken = brokenKeys.includes(key);

            if (isBroken) {
                const roll = Math.random();

                // Case 1: Key fails completely
                if (roll < failureRate) {
                    setLastBrokenKey(key);
                    // Visual feedback trigger could go here
                    return;
                }

                // Case 2: Key scrambles (produces wrong char)
                if (roll < failureRate + scrambleChance) {
                    const randomChar = String.fromCharCode(97 + Math.floor(Math.random() * 26));
                    onInput(randomChar);
                    setLastBrokenKey(key); // Still count as "broken" interaction for effect
                    return;
                }
            }

            // Normal input
            onInput(key);
            setLastBrokenKey(null);
        },
        [brokenKeys, failureRate, scrambleChance, onInput, onBackspace, onEnter]
    );

    useEffect(() => {
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [handleKeyDown]);

    return { lastBrokenKey };
};
