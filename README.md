# Priority Nova — Planificación Financiera & Arquitectura Patrimonial

Sitio web institucional y plataforma de consultoría patrimonial para **Priority Nova** (evolución de *Priority Group*), diseñado bajo la estética y arquitectura **European Private Banking / Swiss Grid**.

## 🚀 Tecnologías

- **Next.js 14** (App Router, Static HTML Export)
- **React 18**
- **Tailwind CSS** (Grilla suiza de 1px, tipografía tabular y tokens editoriales)
- **Lucide Icons**
- **Framer Motion**
- **Google Fonts:** Manrope, Newsreader (italic optical size) e IBM Plex Mono

## 📦 Características

- **Diseño Swiss Grid:** Hairlines nítidos de 1px, contrastes sobrios y acabados editoriales.
- **Fotografía Real:** Integración del equipo fundador (Helena Davonis, Gustavo Luszczuk, Sergio Navarro) y sede central en Diagonal Norte, CABA.
- **Misión & Visión Oficiales:** Basadas en la identidad y trayectoria de Priority Nova en LinkedIn e Instagram.
- **Acordeón Sticky de Soluciones:** Retiro en moneda dura, protección familiar y seguros patrimoniales con aseguradoras líderes (Zurich, SMG Life, Allianz, Sancor, SURA, Federación Patronal).
- **Diagnóstico Sin Cargo en 2 Pasos:** Modal con derivación contextual precargada a WhatsApp.
- **Academia de Planificadores:** Sección B2B con postulación directa y adjunto de CV.
- **Modo Edición en Vivo:** Permite probar fotografías reales y editar textos institucionales en tiempo real.

## 🛠️ Comandos de Desarrollo

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción (Export estático a /out)
npm run build

# Servir localmente la compilación estática
npm run start
```

## 🌐 Despliegue en GitHub Pages

Este proyecto está configurado para exportación estática (`output: 'export'`) y despliegue automatizado con **GitHub Actions**:

1. Subir los cambios a la rama `main`:
   ```bash
   git push origin main
   ```
2. En GitHub, ir a **Settings > Pages** y en **Source** seleccionar **GitHub Actions**.
3. El workflow `.github/workflows/deploy.yml` compilará y publicará la web de manera automática en `https://<usuario>.github.io/<repositorio>/`.
