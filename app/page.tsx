'use client';

import { useState } from 'react';
import { Tabs } from '@/components/ui/Tabs';
import { Gallery } from '@/components/sections/Gallery';
import { Reviews } from '@/components/sections/Reviews';
import { Booking } from '@/components/sections/Booking';
import { MOCK_TATTOOS, MOCK_REVIEWS } from '@/lib/mock-data';

export default function Home() {
  const [activeTab, setActiveTab] = useState('gallery');

  const tabs = [
    { id: 'gallery', label: '🎨 Galería' },
    { id: 'reviews', label: '⭐ Reseñas' },
    { id: 'booking', label: '📅 Agendar' },
  ];

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Header */}
      <header className="relative overflow-hidden border-b border-zinc-800">
        <div className="absolute inset-0 bg-linear-to-b from-red-950/20 to-transparent" />
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-black text-white mb-4 tracking-tight">
              <span className="bg-linear-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
                Ink Studio
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-zinc-400 mb-8 max-w-2xl mx-auto">
              Arte en tu piel. Cada tatuaje cuenta una historia única.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-zinc-500">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🏆</span>
                <span>+5 años de experiencia</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">⭐</span>
                <span>500+ clientes satisfechos</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🎨</span>
                <span>Todos los estilos</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="sticky top-0 z-40 bg-black/80 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="animate-fade-in">
          {activeTab === 'gallery' && <Gallery tattoos={MOCK_TATTOOS} />}
          {activeTab === 'reviews' && <Reviews reviews={MOCK_REVIEWS} />}
          {activeTab === 'booking' && <Booking />}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold text-white mb-4">Ink Studio</h3>
              <p className="text-zinc-400 text-sm">
                Estudio profesional de tatuajes. Creando arte corporal único desde 2019.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Contacto</h4>
              <div className="space-y-2 text-sm text-zinc-400">
                <p>📍 Calle del Arte, 123</p>
                <p>📞 +34 600 123 456</p>
                <p>✉️ info@inkstudio.com</p>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Horario</h4>
              <div className="space-y-2 text-sm text-zinc-400">
                <p>Lunes - Viernes: 10:00 - 20:00</p>
                <p>Sábado: 11:00 - 19:00</p>
                <p>Domingo: Cerrado</p>
              </div>
            </div>
          </div>

          <div className="border-t border-zinc-800 mt-8 pt-8 text-center text-sm text-zinc-500">
            <p>&copy; 2024 Ink Studio. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
