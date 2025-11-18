'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Review } from '@/types';
import { Card } from '@/components/ui/Card';
import { StarRating } from '@/components/ui/StarRating';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';

interface ReviewsProps {
    reviews: Review[];
}

export function Reviews({ reviews }: ReviewsProps) {
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        author: '',
        rating: 5,
        comment: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Aquí iría la lógica para enviar la reseña
        console.log('Nueva reseña:', formData);
        setShowForm(false);
        setFormData({ author: '', rating: 5, comment: '' });
    };

    const averageRating = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;

    return (
        <div className="w-full">
            {/* Stats */}
            <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="text-center">
                    <div className="text-5xl font-bold text-white mb-2">
                        {averageRating.toFixed(1)}
                    </div>
                    <StarRating rating={Math.round(averageRating)} size="lg" />
                    <p className="text-zinc-400 mt-2">{reviews.length} reseñas</p>
                </Card>

                <Card className="text-center">
                    <div className="text-5xl font-bold text-white mb-2">
                        {reviews.filter(r => r.rating === 5).length}
                    </div>
                    <p className="text-zinc-300 font-medium">5 Estrellas</p>
                    <p className="text-zinc-400 text-sm mt-1">
                        {((reviews.filter(r => r.rating === 5).length / reviews.length) * 100).toFixed(0)}% del total
                    </p>
                </Card>

                <Card className="text-center">
                    <div className="text-5xl font-bold text-white mb-2">
                        {reviews.filter(r => r.imageUrl).length}
                    </div>
                    <p className="text-zinc-300 font-medium">Con Fotos</p>
                    <p className="text-zinc-400 text-sm mt-1">Trabajos destacados</p>
                </Card>
            </div>

            {/* Add Review Button */}
            <div className="mb-8">
                <Button onClick={() => setShowForm(!showForm)} className="w-full md:w-auto">
                    {showForm ? 'Cancelar' : '✍️ Escribir Reseña'}
                </Button>
            </div>

            {/* Review Form */}
            {showForm && (
                <Card className="mb-8">
                    <h3 className="text-2xl font-bold text-white mb-6">Comparte tu experiencia</h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <Input
                            label="Tu nombre"
                            placeholder="Nombre completo"
                            value={formData.author}
                            onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                            required
                        />

                        <div>
                            <label className="block text-sm font-medium text-zinc-300 mb-2">
                                Calificación
                            </label>
                            <StarRating
                                rating={formData.rating}
                                size="lg"
                                interactive
                                onChange={(rating) => setFormData({ ...formData, rating })}
                            />
                        </div>

                        <Textarea
                            label="Tu reseña"
                            placeholder="Cuéntanos sobre tu experiencia..."
                            rows={4}
                            value={formData.comment}
                            onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                            required
                        />

                        <Button type="submit">Publicar Reseña</Button>
                    </form>
                </Card>
            )}

            {/* Reviews List */}
            <div className="space-y-6">
                {reviews.map((review) => (
                    <Card key={review.id}>
                        <div className="flex items-start gap-4">
                            {review.imageUrl && (
                                <div className="relative w-24 h-24 rounded-lg overflow-hidden shrink-0">
                                    <Image
                                        src={review.imageUrl}
                                        alt={`Tatuaje de ${review.author}`}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            )}

                            <div className="flex-1">
                                <div className="flex items-start justify-between mb-2">
                                    <div>
                                        <h4 className="text-lg font-bold text-white">{review.author}</h4>
                                        <p className="text-sm text-zinc-500">
                                            {new Date(review.createdAt).toLocaleDateString('es-ES', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric'
                                            })}
                                        </p>
                                    </div>
                                    <StarRating rating={review.rating} />
                                </div>

                                <p className="text-zinc-300 leading-relaxed">{review.comment}</p>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
