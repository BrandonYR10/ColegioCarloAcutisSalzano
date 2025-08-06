# Web Colegio Carlo Acutis Salzano

Sitio web moderno y responsivo para el Colegio Carlo Acutis Salzano, desarrollado con Next.js 14, TypeScript y Tailwind CSS.

## 🚀 Características

- **Diseño Moderno**: Interfaz limpia y profesional
- **Responsive**: Optimizado para todos los dispositivos
- **SEO Optimizado**: Metadatos completos para mejor posicionamiento
- **Alta Velocidad**: Generación estática (SSG) para máxima performance
- **Accesibilidad**: Cumple con estándares de accesibilidad web
- **Botón WhatsApp**: Contacto directo desde cualquier página
- **Redes Sociales**: Integración completa con redes sociales

## 📋 Páginas Incluidas

- **Inicio**: Página principal con información general
- **Nosotros**: Historia, misión, visión y valores
- **Niveles Educativos**: Inicial, Primaria y Secundaria
- **Matrícula**: Proceso, requisitos y formulario de contacto

## 🛠️ Tecnologías Utilizadas

- **Next.js 14**: Framework de React con App Router
- **TypeScript**: Tipado estático para mayor seguridad
- **Tailwind CSS**: Framework de CSS utility-first
- **Lucide React**: Iconos modernos y ligeros
- **Framer Motion**: Animaciones suaves (opcional)

## 📦 Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/tu-usuario/web-colegio.git
   cd web-colegio
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Ejecutar en desarrollo**
   ```bash
   npm run dev
   ```

4. **Abrir en el navegador**
   ```
   http://localhost:3000
   ```

## 🏗️ Scripts Disponibles

- `npm run dev` - Servidor de desarrollo
- `npm run build` - Construir para producción
- `npm run start` - Servidor de producción
- `npm run lint` - Verificar código

## 📁 Estructura del Proyecto

```
web-colegio/
├── app/                    # Páginas de la aplicación
│   ├── globals.css        # Estilos globales
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Página de inicio
│   ├── nosotros/          # Página Nosotros
│   ├── niveles/           # Página Niveles Educativos
│   └── matricula/         # Página Matrícula
├── components/            # Componentes reutilizables
│   ├── Navbar.tsx        # Navegación principal
│   ├── Footer.tsx        # Pie de página
│   └── WhatsAppButton.tsx # Botón de WhatsApp
├── public/               # Archivos estáticos
└── package.json          # Dependencias y scripts
```

## 🎨 Personalización

### Colores
Los colores se pueden personalizar en `tailwind.config.js`:

```javascript
colors: {
  primary: {
    50: '#f0f9ff',
    // ... más tonos
  },
  secondary: {
    50: '#fefce8',
    // ... más tonos
  }
}
```

### Contenido
- **Información del colegio**: Editar en los componentes correspondientes
- **Redes sociales**: Actualizar enlaces en `Navbar.tsx` y `Footer.tsx`
- **WhatsApp**: Cambiar número en `WhatsAppButton.tsx`

## 📱 Características Responsive

- **Mobile First**: Diseño optimizado para móviles
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Navegación**: Menú hamburguesa en móviles
- **Imágenes**: Optimizadas para diferentes tamaños de pantalla

## 🔧 Configuración SEO

El proyecto incluye metadatos optimizados para SEO:

- **Títulos dinámicos**: Cada página tiene su título específico
- **Descripciones**: Meta descripciones únicas por página
- **Open Graph**: Para compartir en redes sociales
- **Twitter Cards**: Optimizado para Twitter
- **Canonical URLs**: Evita contenido duplicado

## 🚀 Despliegue

### Vercel (Recomendado)
1. Conectar repositorio a Vercel
2. Configurar variables de entorno si es necesario
3. Desplegar automáticamente

### Netlify
1. Conectar repositorio a Netlify
2. Configurar build command: `npm run build`
3. Configurar publish directory: `.next`

### Otros
- **Build**: `npm run build`
- **Start**: `npm run start`
- **Puerto**: 3000 (por defecto)

## 📞 Soporte

Para soporte técnico o consultas sobre el proyecto:

- **Email**: soporte@colegiocarloacutis.edu.pe
- **WhatsApp**: +51 944 260 065
- **Teléfono**: +51 1 234-5678

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crear una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir un Pull Request

---

**Desarrollado con ❤️ para el Colegio Carlo Acutis Salzano** 