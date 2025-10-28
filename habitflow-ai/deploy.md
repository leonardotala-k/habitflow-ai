# 🚀 Guía de Deployment desde Cero

## Pasos Completos para Deployment en Git y Vercel

### 1. Preparar el Proyecto Local

```bash
# Verificar que Node.js esté instalado (versión 18+)
node --version

# Instalar dependencias
npm install

# Probar que todo funcione localmente
npm run dev
# Abrir http://localhost:3000 para verificar
```

### 2. Configurar Git Repository

```bash
# Inicializar git (si no está inicializado)
git init

# Agregar todos los archivos
git add .

# Hacer commit inicial
git commit -m "feat: initial HabitFlow AI setup"

# Verificar el estado
git status
```

### 3. Crear y Conectar Repositorio Remoto

#### Opción A: Usando GitHub CLI
```bash
gh repo create habitflow-ai --public --description "Modern habit tracker with Next.js"
git remote add origin https://github.com/TU-USUARIO/habitflow-ai.git
```

#### Opción B: Manualmente en GitHub
1. Ve a https://github.com/new
2. Nombre: `habitflow-ai`
3. Descripción: "Modern habit tracker with Next.js"
4. Público o Privado (tu elección)
5. NO marcar "Initialize with README" (ya tenemos archivos)
6. Click "Create repository"

```bash
# Conectar con el repositorio creado
git remote add origin https://github.com/TU-USUARIO/habitflow-ai.git
git branch -M main
git push -u origin main
```

### 4. Deploy en Vercel

#### Método 1: Vercel Dashboard (Más fácil)
1. Ve a [vercel.com](https://vercel.com)
2. Click "Login" y conecta tu cuenta de GitHub
3. Click "New Project"
4. Busca tu repositorio `habitflow-ai`
5. Click "Import"
6. **Configuración automática detectada:**
   - Framework Preset: Next.js ✅
   - Build Command: `npm run build` ✅
   - Output Directory: `.next` ✅
   - Install Command: `npm install` ✅
7. Click "Deploy"
8. ¡Espera 2-3 minutos y listo! 🎉

#### Método 2: Vercel CLI
```bash
# Instalar Vercel CLI globalmente
npm i -g vercel

# Login en Vercel
vercel login

# Deploy desde la carpeta del proyecto
vercel

# Seguir las instrucciones:
# - Link to existing project? No
# - Project name: habitflow-ai
# - Directory: ./ (enter)
# - Settings detected correctly? Yes

# Para deploys futuros, solo usar:
vercel --prod
```

### 5. Verificar Deployment

Después del deployment exitoso:

✅ **Vercel te dará una URL como:** `https://habitflow-ai-tu-usuario.vercel.app`

✅ **Funcionalidades a verificar:**
- [ ] La página carga correctamente
- [ ] Se puede completar el setup inicial
- [ ] Los hábitos se pueden crear y marcar
- [ ] La navegación funciona
- [ ] Es responsive en móvil

### 6. Configurar Dominio Personalizado (Opcional)

En el dashboard de Vercel:
1. Ve a tu proyecto
2. Tab "Settings" > "Domains"
3. Agregar tu dominio personalizado

### 7. Setup de Desarrollo Continuo

```bash
# Para futuras actualizaciones:
git add .
git commit -m "feat/fix: descripción del cambio"
git push

# Vercel automáticamente hará redeploy 🚀
```

### 8. Variables de Entorno (Si las necesitas)

En Vercel Dashboard:
1. Proyecto > Settings > Environment Variables
2. Agregar variables como `NEXT_PUBLIC_API_URL`

### Comandos de Troubleshooting

```bash
# Si hay problemas con dependencias
npm ci  # Instalar desde package-lock.json

# Si hay errores de build
npm run build  # Probar build localmente

# Ver logs detallados
npm run build -- --debug

# Limpiar cache de Next.js
rm -rf .next
npm run build
```

## 🎯 Resultado Final

Después de seguir estos pasos tendrás:

✅ **Repositorio Git** con tu código organizado  
✅ **Deploy automático** en Vercel  
✅ **URL pública** funcionando  
✅ **CI/CD configurado** (push = redeploy automático)  

---

**¡Tu HabitFlow AI estará online y listo para usar! 🌟**
