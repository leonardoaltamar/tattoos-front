'use client';

import { useState } from 'react';

interface Tab {
    id: string;
    label: string;
}

interface TabsProps {
    tabs: Tab[];
    activeTab: string;
    onChange: (tabId: string) => void;
}

export function Tabs({ tabs, activeTab, onChange }: TabsProps) {
    return (
        <div className="flex gap-1 bg-zinc-900/50 p-1 rounded-xl border border-zinc-800 backdrop-blur-sm">
            {tabs.map((tab) => (
                <button
                    key={tab.id}
                    onClick={() => onChange(tab.id)}
                    className={`
            px-6 py-3 rounded-lg font-medium transition-all duration-300
            ${activeTab === tab.id
                            ? 'bg-linear-to-r from-red-600 to-orange-600 text-white shadow-lg shadow-red-900/50'
                            : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
                        }
          `}
                >
                    {tab.label}
                </button>
            ))}
        </div>
    );
}
