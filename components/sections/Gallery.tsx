'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Tattoo } from '@/types';
import { TATTOO_CATEGORIES } from '@/lib/constants';
import { Card } from '@/components/ui/Card';

interface GalleryProps {
    tattoos: Tattoo[];
}

export function Gallery({ tattoos }: GalleryProps) {
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [selectedTattoo, setSelectedTattoo] = useState<Tattoo | null>(null);

    const filteredTattoos = selectedCategory === 'all'
        ? tattoos
        : tattoos.filter(t => t.category === selectedCategory);

    return (
        <div className="w-full">
            {/* Category Filter */}
            <div className="mb-8 flex flex-wrap gap-3">
                <button
                    onClick={() => setSelectedCategory('all')}
                    className={`
            px-4 py-2 rounded-lg font-medium transition-all duration-300
            ${selectedCategory === 'all'
                            ? 'bg-red-600 text-white shadow-lg shadow-red-900/50'
                            : 'bg-zinc-800/50 text-zinc-400 hover:text-white hover:bg-zinc-800'
                        }
          `}
                >
                    Todos
                </button>
                {TATTOO_CATEGORIES.map((cat) => (
                    <button
                        key={cat.value}
                        onClick={() => setSelectedCategory(cat.value)}
                        className={`
              px-4 py-2 rounded-lg font-medium transition-all duration-300
              ${selectedCategory === cat.value
                                ? 'bg-red-600 text-white shadow-lg shadow-red-900/50'
                                : 'bg-zinc-800/50 text-zinc-400 hover:text-white hover:bg-zinc-800'
                            }
            `}
                    >
                        {cat.label}
                    </button>
                ))}
            </div>

            {/* Gallery Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTattoos.map((tattoo) => (
                    <Card
                        key={tattoo.id}
                        className="cursor-pointer group overflow-hidden p-0"
                        onClick={() => setSelectedTattoo(tattoo)}
                    >
                        <div className="relative h-64 overflow-hidden">
                            <Image
                                src={tattoo.imageUrl}
                                alt={tattoo.title}
                                fill
                                className="object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                <h3 className="text-xl font-bold text-white mb-1">{tattoo.title}</h3>
                                <p className="text-zinc-300 text-sm">{tattoo.artist}</p>
                            </div>
                        </div>
                        <div className="p-4">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-semibold text-red-500 uppercase tracking-wider">
                                    {TATTOO_CATEGORIES.find(c => c.value === tattoo.category)?.label}
                                </span>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Modal */}
            {selectedTattoo && (
                <div
                    className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    onClick={() => setSelectedTattoo(null)}
                >
                    <div
                        className="max-w-4xl w-full bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="relative h-96">
                            <Image
                                src={selectedTattoo.imageUrl}
                                alt={selectedTattoo.title}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="p-6">
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <h2 className="text-3xl font-bold text-white mb-2">{selectedTattoo.title}</h2>
                                    <p className="text-zinc-400">Por {selectedTattoo.artist}</p>
                                </div>
                                <button
                                    onClick={() => setSelectedTattoo(null)}
                                    className="text-zinc-400 hover:text-white transition-colors"
                                >
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                            <p className="text-zinc-300 mb-4">{selectedTattoo.description}</p>
                            <div className="flex items-center gap-2">
                                <span className="px-3 py-1 bg-red-600/20 text-red-500 rounded-full text-sm font-semibold">
                                    {TATTOO_CATEGORIES.find(c => c.value === selectedTattoo.category)?.label}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
