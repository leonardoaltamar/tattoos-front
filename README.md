# Ink Studio - Tattoo Gallery & Booking System

Un proyecto moderno de galería de tatuajes con sistema de reseñas y agendamiento online, construido con Next.js 16, TypeScript y Tailwind CSS.

## 🎨 Características

- **Galería Interactiva**: Navegación por categorías con filtros dinámicos
- **Sistema de Reseñas**: Calificaciones con estrellas y comentarios de clientes
- **Agendamiento Online**: Sistema completo de reservas con selección de fecha y hora
- **Diseño Temático**: Interfaz dark mode con estética de tatuajes
- **Responsive**: Totalmente adaptable a todos los dispositivos
- **Arquitectura Escalable**: Código modular y fácil de mantener

## 📁 Estructura del Proyecto

```
tattoos-front/
├── app/
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx             # Página principal
│   └── globals.css          # Estilos globales
├── components/
│   ├── ui/                  # Componentes reutilizables
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   ├── StarRating.tsx
│   │   ├── Tabs.tsx
│   │   └── Textarea.tsx
│   └── sections/            # Secciones de la aplicación
│       ├── Gallery.tsx      # Galería de tatuajes
│       ├── Reviews.tsx      # Sistema de reseñas
│       └── Booking.tsx      # Sistema de agendamiento
├── lib/
│   ├── constants.ts         # Constantes de la aplicación
│   ├── mock-data.ts         # Datos de ejemplo
│   └── utils.ts             # Utilidades
└── types/
    └── index.ts             # Definiciones TypeScript
```

## 🚀 Instalación y Uso


## 🚀 Instalación y Uso

```bash
# Instalar dependencias
npm install

# Modo desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver el resultado.

## 🛠️ Tecnologías

- **Next.js 16** - Framework React con App Router
- **TypeScript** - Tipado estático
- **Tailwind CSS 4** - Estilos utility-first
- **Lucide React** - Iconos modernos
- **tw-animate-css** - Animaciones CSS

## 📝 Funcionalidades

### Galería
- Filtrar tatuajes por categoría (Traditional, Realism, Tribal, Japanese, etc.)
- Ver detalles en modal interactivo
- Imágenes optimizadas con Next.js Image

### Reseñas
- Ver estadísticas generales (promedio, distribución de calificaciones)
- Leer comentarios de clientes con fotos
- Agregar nuevas reseñas con sistema de estrellas

### Agendamiento
- Seleccionar fecha disponible (excluyendo domingos)
- Elegir horario (9:00 - 19:00)
- Completar formulario de contacto
- Especificar tipo y descripción del tatuaje deseado

## 🎨 Personalización

### Colores Principales
Los colores se pueden modificar en `app/globals.css`:
- Rojo: `#dc2626` (red-600) - Acentos principales
- Naranja: `#ea580c` (orange-600) - Gradientes
- Zinc: Escala de grises oscuros para fondos

### Datos Mock
Los datos de ejemplo están en `lib/mock-data.ts`. Para conectar con un backend real:

1. Crear servicios API en `lib/services/`
2. Reemplazar imports de mock-data con llamadas a la API
3. Implementar manejo de estado (React Query, SWR, o Context API)

## 📱 Próximas Características

- [ ] Backend API (Node.js/Express o Next.js API Routes)
- [ ] Base de datos (PostgreSQL/MongoDB)
- [ ] Autenticación de usuarios
- [ ] Panel de administración
- [ ] Sistema de pagos (Stripe/PayPal)
- [ ] Notificaciones por email
- [ ] Upload de imágenes con Cloudinary
- [ ] Chat en tiempo real

## 🤝 Contribuir

Las contribuciones son bienvenidas:

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request


5. Abre un Pull Request

---

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la Licencia MIT.

---

Desarrollado con ❤️ para la comunidad de tatuajes

