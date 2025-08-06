import type { Metadata } from 'next'
import Link from 'next/link'
import { BookOpen, Users, Award, Clock, CheckCircle, ArrowRight, Brain, Heart, Target, Star } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

export const metadata: Metadata = {
  title: 'Niveles Educativos',
  description: 'Conoce nuestros niveles educativos: Inicial, Primaria y Secundaria. Formación integral desde los 3 años hasta la preparación universitaria.',
}

export default function NivelesPage() {
  const niveles = [
    {
      name: 'Inicial',
      age: '3 a 5 años',
      description: 'Desarrollo integral de habilidades básicas y estimulación temprana',
      color: 'bg-blue-500',
      icon: Heart,
      features: [
        'Desarrollo psicomotor y coordinación',
        'Estimulación temprana del lenguaje',
        'Juego como método de aprendizaje',
        'Desarrollo de habilidades sociales',
        'Iniciación a las matemáticas',
        'Expresión artística y creatividad'
      ],
      schedule: '8:00 AM - 12:00 PM',
      teachers: 'Docentes especializados en educación inicial'
    },
    {
      name: 'Primaria',
      age: '6 a 11 años',
      description: 'Fundamentos académicos sólidos y desarrollo de valores',
      color: 'bg-green-500',
      icon: BookOpen,
      features: [
        'Matemáticas y comunicación integral',
        'Ciencias y tecnología',
        'Desarrollo de valores y ciudadanía',
        'Actividades deportivas y recreativas',
        'Inglés desde primer grado',
        'Proyectos de investigación escolar'
      ],
      schedule: '7:30 AM - 2:30 PM',
      teachers: 'Docentes especializados por áreas'
    },
    {
      name: 'Secundaria',
      age: '12 a 16 años',
      description: 'Preparación universitaria y desarrollo de liderazgo',
      color: 'bg-purple-500',
      icon: Target,
      features: [
        'Preparación para la universidad',
        'Liderazgo estudiantil',
        'Proyectos de investigación',
        'Orientación vocacional',
        'Tecnología e informática avanzada',
        'Participación en olimpiadas académicas'
      ],
      schedule: '7:00 AM - 3:00 PM',
      teachers: 'Docentes especializados con maestrías'
    }
  ]

  const metodologias = [
    {
      icon: Brain,
      title: 'Aprendizaje Basado en Proyectos',
      description: 'Los estudiantes desarrollan proyectos reales que integran múltiples disciplinas.'
    },
    {
      icon: Users,
      title: 'Trabajo Colaborativo',
      description: 'Fomentamos el trabajo en equipo y la cooperación entre estudiantes.'
    },
    {
      icon: Star,
      title: 'Metodología STEAM',
      description: 'Integramos Ciencia, Tecnología, Ingeniería, Arte y Matemáticas.'
    },
    {
      icon: Award,
      title: 'Evaluación Continua',
      description: 'Seguimiento personalizado del progreso de cada estudiante.'
    }
  ]

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative container-custom section-padding">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Niveles <span className="text-secondary-400">Educativos</span>
            </h1>
            <p className="text-xl max-w-3xl mx-auto">
              Ofrecemos una educación integral desde los primeros años hasta la preparación universitaria, adaptada a cada etapa del desarrollo.
            </p>
          </div>
        </div>
      </section>

      {/* Niveles Detallados */}
      <section className="section-padding">
        <div className="container-custom">
          {niveles.map((nivel, index) => (
            <div key={index} className={`mb-20 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="flex items-center space-x-4 mb-6">
                    <div className={`w-16 h-16 ${nivel.color} rounded-full flex items-center justify-center`}>
                      <nivel.icon size={32} className="text-white" />
                    </div>
                    <div>
                      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                        {nivel.name}
                      </h2>
                      <p className="text-xl text-gray-600">{nivel.age}</p>
                    </div>
                  </div>
                  
                  <p className="text-lg text-gray-600 mb-6">
                    {nivel.description}
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-gray-900 mb-1">Horario</h4>
                      <p className="text-gray-600">{nivel.schedule}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-gray-900 mb-1">Docentes</h4>
                      <p className="text-gray-600">{nivel.teachers}</p>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    Características Principales
                  </h3>
                  <ul className="space-y-2">
                    {nivel.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-3">
                        <CheckCircle size={16} className="text-green-500 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Link 
                    href="/matricula" 
                    className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-semibold mt-6"
                  >
                    <span>Matricular en {nivel.name}</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
                
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="w-full h-96 bg-gray-200 rounded-2xl flex items-center justify-center">
                    <div className="text-center text-gray-500">
                      <nivel.icon size={64} className="mx-auto mb-4" />
                      <p className="text-lg">Imagen de {nivel.name}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Metodologías */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nuestras Metodologías
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Utilizamos metodologías innovadoras que garantizan un aprendizaje efectivo y significativo.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {metodologias.map((metodologia, index) => (
              <div key={index} className="card p-6 text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <metodologia.icon size={32} className="text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {metodologia.title}
                </h3>
                <p className="text-gray-600">
                  {metodologia.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instalaciones */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Instalaciones Modernas
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Contamos con instalaciones diseñadas para optimizar el aprendizaje y desarrollo de nuestros estudiantes.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card p-6 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen size={32} className="text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Biblioteca Digital
              </h3>
              <p className="text-gray-600">
                Acceso a recursos digitales y físicos para investigación y lectura.
              </p>
            </div>
            
            <div className="card p-6 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users size={32} className="text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Laboratorios de Ciencias
              </h3>
              <p className="text-gray-600">
                Equipamiento moderno para experimentos y prácticas científicas.
              </p>
            </div>
            
            <div className="card p-6 text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award size={32} className="text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Sala de Tecnología
              </h3>
              <p className="text-gray-600">
                Computadoras y dispositivos para el desarrollo de habilidades digitales.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ¿Listo para comenzar?
          </h2>
          <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
            Las matrículas están abiertas para todos los niveles. Contáctanos para más información.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/matricula" className="btn-secondary">
              Matricular Ahora
            </Link>
            <Link href="/nosotros" className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
              Conocer Más
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  )
} 