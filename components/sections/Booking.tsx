'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Select } from '@/components/ui/Select';
import { TATTOO_CATEGORIES, TIME_SLOTS } from '@/lib/constants';

export function Booking() {
    const [selectedDate, setSelectedDate] = useState('');
    const [selectedTime, setSelectedTime] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        tattooType: '',
        description: '',
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Aquí iría la lógica para enviar la cita
        console.log('Nueva cita:', {
            ...formData,
            date: selectedDate,
            time: selectedTime,
        });
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
    };

    // Generar próximos 30 días (excluyendo domingos)
    const getAvailableDates = () => {
        const dates = [];
        const today = new Date();
        for (let i = 1; i <= 30; i++) {
            const date = new Date(today);
            date.setDate(today.getDate() + i);
            if (date.getDay() !== 0) { // Excluir domingos
                dates.push(date.toISOString().split('T')[0]);
            }
        }
        return dates;
    };

    const availableDates = getAvailableDates();

    return (
        <div className="w-full max-w-4xl mx-auto">
            {submitted && (
                <div className="mb-6 p-4 bg-green-600/20 border border-green-600 rounded-lg text-green-400 text-center animate-fade-in">
                    ✓ ¡Solicitud enviada! Te contactaremos pronto para confirmar tu cita.
                </div>
            )}

            <Card>
                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-white mb-2">Agenda tu Sesión</h2>
                    <p className="text-zinc-400">
                        Completa el formulario y nos pondremos en contacto contigo para confirmar tu cita.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Información Personal */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-bold text-white flex items-center gap-2">
                            <span className="flex items-center justify-center w-8 h-8 bg-red-600 rounded-full text-sm">1</span>
                            Información Personal
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input
                                label="Nombre completo"
                                placeholder="Tu nombre"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                            />

                            <Input
                                label="Correo electrónico"
                                type="email"
                                placeholder="tu@email.com"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                            />
                        </div>

                        <Input
                            label="Teléfono"
                            type="tel"
                            placeholder="+34 600 000 000"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            required
                        />
                    </div>

                    {/* Detalles del Tatuaje */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-bold text-white flex items-center gap-2">
                            <span className="flex items-center justify-center w-8 h-8 bg-red-600 rounded-full text-sm">2</span>
                            Detalles del Tatuaje
                        </h3>

                        <Select
                            label="Tipo de tatuaje"
                            options={[
                                { value: '', label: 'Selecciona un estilo' },
                                ...TATTOO_CATEGORIES.map(cat => ({ value: cat.value, label: cat.label }))
                            ]}
                            value={formData.tattooType}
                            onChange={(e) => setFormData({ ...formData, tattooType: e.target.value })}
                            required
                        />

                        <Textarea
                            label="Descripción del diseño"
                            placeholder="Describe el tatuaje que deseas, incluye detalles como tamaño, ubicación, colores, etc."
                            rows={5}
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            required
                        />
                    </div>

                    {/* Fecha y Hora */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-bold text-white flex items-center gap-2">
                            <span className="flex items-center justify-center w-8 h-8 bg-red-600 rounded-full text-sm">3</span>
                            Fecha y Hora
                        </h3>

                        <Select
                            label="Fecha preferida"
                            options={[
                                { value: '', label: 'Selecciona una fecha' },
                                ...availableDates.map(date => ({
                                    value: date,
                                    label: new Date(date + 'T00:00:00').toLocaleDateString('es-ES', {
                                        weekday: 'long',
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric'
                                    })
                                }))
                            ]}
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            required
                        />

                        {selectedDate && (
                            <div>
                                <label className="block text-sm font-medium text-zinc-300 mb-3">
                                    Hora preferida
                                </label>
                                <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                                    {TIME_SLOTS.map((time) => (
                                        <button
                                            key={time}
                                            type="button"
                                            onClick={() => setSelectedTime(time)}
                                            className={`
                        px-4 py-3 rounded-lg font-medium transition-all duration-300
                        ${selectedTime === time
                                                    ? 'bg-red-600 text-white shadow-lg shadow-red-900/50'
                                                    : 'bg-zinc-800/50 text-zinc-400 hover:text-white hover:bg-zinc-800'
                                                }
                      `}
                                        >
                                            {time}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Submit */}
                    <div className="pt-4">
                        <Button
                            type="submit"
                            size="lg"
                            className="w-full"
                            disabled={!selectedTime}
                        >
                            📅 Solicitar Cita
                        </Button>
                        <p className="text-sm text-zinc-500 text-center mt-3">
                            * Te contactaremos en menos de 24 horas para confirmar tu cita
                        </p>
                    </div>
                </form>
            </Card>

            {/* Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                <Card className="text-center">
                    <div className="text-4xl mb-2">⏰</div>
                    <h4 className="font-bold text-white mb-1">Horario</h4>
                    <p className="text-sm text-zinc-400">Lun - Sáb: 9:00 - 20:00</p>
                </Card>

                <Card className="text-center">
                    <div className="text-4xl mb-2">💰</div>
                    <h4 className="font-bold text-white mb-1">Depósito</h4>
                    <p className="text-sm text-zinc-400">50€ para reservar tu cita</p>
                </Card>

                <Card className="text-center">
                    <div className="text-4xl mb-2">✨</div>
                    <h4 className="font-bold text-white mb-1">Consulta Gratis</h4>
                    <p className="text-sm text-zinc-400">Primera consulta sin costo</p>
                </Card>
            </div>
        </div>
    );
}
