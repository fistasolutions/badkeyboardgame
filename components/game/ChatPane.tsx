import React from 'react';
import { motion } from 'framer-motion';
import { Bot, User, Copy } from 'lucide-react';

interface ChatPaneProps {
    targetCode: string;
    levelTitle: string;
    levelDescription: string;
}

export default function ChatPane({ targetCode, levelTitle, levelDescription }: ChatPaneProps) {
    return (
        <div className="h-full w-full bg-[#f3f4f6] flex flex-col relative">
            {/* Header */}
            <div className="h-14 bg-white border-b border-gray-200 flex items-center px-6 shadow-sm z-10">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-3">
                    <Bot className="text-white w-5 h-5" />
                </div>
                <div>
                    <h2 className="font-semibold text-gray-800">Senior Dev AI</h2>
                    <p className="text-xs text-green-600 flex items-center">
                        <span className="w-2 h-2 bg-green-500 rounded-full mr-1 animate-pulse" />
                        Online
                    </p>
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {/* User Message (Prompt) */}
                <div className="flex justify-end">
                    <div className="bg-blue-600 text-white px-4 py-3 rounded-2xl rounded-tr-none max-w-[80%] shadow-md">
                        <p className="text-sm">How do I solve the "{levelTitle}" problem?</p>
                    </div>
                    <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center ml-3 mt-1">
                        <User className="text-gray-600 w-5 h-5" />
                    </div>
                </div>

                {/* AI Response */}
                <div className="flex justify-start">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                        <Bot className="text-white w-5 h-5" />
                    </div>
                    <div className="flex flex-col max-w-[90%] space-y-2">
                        <div className="bg-white text-gray-800 px-5 py-4 rounded-2xl rounded-tl-none shadow-md border border-gray-100">
                            <p className="text-sm mb-3 text-gray-600">{levelDescription}</p>

                            {/* Code Block */}
                            <div className="relative group">
                                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="flex items-center space-x-1 text-xs text-gray-400 bg-gray-800/50 px-2 py-1 rounded">
                                        <Copy className="w-3 h-3" />
                                        <span>Copy</span>
                                    </div>
                                </div>
                                <pre className="bg-[#1e1e1e] text-[#d4d4d4] p-4 rounded-lg text-sm font-mono overflow-x-auto shadow-inner border border-gray-800">
                                    <code>{targetCode}</code>
                                </pre>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
