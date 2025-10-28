# 🌟 HabitFlow AI

Un habit tracker moderno y elegante construido con Next.js, TypeScript y Tailwind CSS. Diseñado para ayudarte a construir mejores hábitos con una interfaz limpia e intuitiva.

## ✨ Características

- 📱 **Interfaz Responsive**: Funciona perfectamente en desktop y móvil
- 🎨 **Diseño Moderno**: UI elegante con gradientes y animaciones suaves  
- 📊 **Seguimiento de Progreso**: Visualiza tu progreso con estadísticas en tiempo real
- 🤖 **Insights con IA**: Recomendaciones personalizadas para mejorar tus hábitos
- ⚡ **Performance Optimizada**: Construido con las mejores prácticas de Next.js

## 🚀 Deployment en Vercel (Desde Cero)

### 1. Preparar el Repositorio Git

```bash
# En tu carpeta del proyecto
git init
git add .
git commit -m "Initial commit - HabitFlow AI"

# Conectar con tu repositorio remoto
git remote add origin https://github.com/tu-usuario/habitflow-ai.git
git branch -M main
git push -u origin main
```

### 2. Deploy en Vercel

1. **Ve a [vercel.com](https://vercel.com)** y conecta tu cuenta de GitHub
2. **Haz clic en "New Project"**
3. **Importa tu repositorio** `habitflow-ai`
4. **Configuración automática**: Vercel detectará automáticamente que es un proyecto Next.js
5. **Deploy**: Haz clic en "Deploy" - ¡listo!

### 3. Configuración del Proyecto (Opcional)

Si necesitas personalizar la configuración:

- **Framework Preset**: Next.js (auto-detectado)
- **Build Command**: `npm run build` (por defecto)
- **Output Directory**: `.next` (por defecto)
- **Install Command**: `npm install` (por defecto)

## 💻 Desarrollo Local

### Prerrequisitos
- Node.js 18.0.0 o superior
- npm o yarn

### Instalación

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/habitflow-ai.git
cd habitflow-ai

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

### Comandos Disponibles

```bash
npm run dev      # Ejecutar en modo desarrollo
npm run build    # Construir para producción
npm run start    # Ejecutar build de producción
npm run lint     # Ejecutar linter
```

## 🏗️ Estructura del Proyecto

```
habitflow-ai/
├── app/                 # App Router de Next.js
│   ├── layout.tsx      # Layout principal
│   ├── page.tsx        # Página principal
│   └── globals.css     # Estilos globales
├── components/         # Componentes React
│   ├── Dashboard.tsx   # Dashboard principal
│   ├── HabitsView.tsx  # Vista de hábitos
│   ├── Navigation.tsx  # Navegación
│   └── UserSetup.tsx   # Configuración inicial
├── lib/               # Librerías y utilidades
│   └── store.ts       # Estado global con Zustand
├── public/            # Archivos estáticos
├── package.json       # Dependencias y scripts
├── next.config.js     # Configuración de Next.js
├── tailwind.config.js # Configuración de Tailwind
├── tsconfig.json      # Configuración de TypeScript
└── vercel.json        # Configuración de Vercel
```

## 🛠️ Tecnologías Utilizadas

- **Framework**: Next.js 14 (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS
- **Estado**: Zustand
- **Deployment**: Vercel
- **Calidad**: ESLint

## 🎯 Funcionalidades

- ✅ **Gestión de Hábitos**: Crear, completar y seguir hábitos diarios
- 📈 **Estadísticas**: Ver progreso y tasas de completación
- 🤖 **Insights IA**: Recomendaciones personalizadas y consejos
- 👤 **Perfil de Usuario**: Configuración personalizada
- 📱 **Responsive Design**: Optimizado para todos los dispositivos

## 📝 Próximas Funcionalidades

- 🔔 Notificaciones push
- 📅 Vista de calendario
- 🏆 Sistema de logros
- 📊 Gráficos avanzados
- 🔄 Sincronización en la nube

## 🤝 Contribución

Las contribuciones son bienvenidas. Por favor:

1. Haz fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

---

**¡Construido con ❤️ para ayudarte a crear mejores hábitos!**

