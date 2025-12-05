import React, { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

interface IdePaneProps {
    code: string;
    lastBrokenKey: string | null;
}

export default function IdePane({ code, lastBrokenKey }: IdePaneProps) {
    const scrollRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [code]);

    return (
        <div className="h-full w-full bg-[#1e1e1e] flex flex-col font-mono text-sm md:text-base relative overflow-hidden border-r border-[#333]">
            {/* Header */}
            <div className="h-10 bg-[#252526] flex items-center px-4 border-b border-[#333] text-[#cccccc] select-none">
                <span className="mr-2 text-blue-400">TS</span>
                <span>solution.ts</span>
            </div>

            {/* Code Area */}
            <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto p-4 ide-scroll relative"
            >
                <div className="flex">
                    {/* Line Numbers */}
                    <div className="flex flex-col text-[#858585] pr-4 text-right select-none min-w-[2rem]">
                        {code.split('\n').map((_, i) => (
                            <span key={i}>{i + 1}</span>
                        ))}
                        <span>{code.split('\n').length + 1}</span>
                    </div>

                    {/* Code Content */}
                    <pre className="text-[#d4d4d4] whitespace-pre-wrap break-all flex-1 font-mono leading-6">
                        {code}
                        <motion.span
                            animate={{ opacity: [1, 0] }}
                            transition={{ repeat: Infinity, duration: 0.8 }}
                            className="inline-block w-2 h-5 bg-blue-400 ml-0.5 align-middle"
                        />
                    </pre>
                </div>
            </div>

            {/* Broken Key Effect Overlay */}
            <AnimatePresence>
                {lastBrokenKey && (
                    <motion.div
                        initial={{ opacity: 0, scale: 1.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 flex items-center justify-center pointer-events-none"
                    >
                        <div className="text-red-500 font-bold text-9xl opacity-20 transform rotate-12">
                            {lastBrokenKey.toUpperCase()}
                        </div>
                        <div className="absolute inset-0 bg-red-500/10 mix-blend-overlay" />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
