import type { Metadata } from 'next'
import { Target, Eye, Heart, Users, Award, Clock, CheckCircle } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

export const metadata: Metadata = {
  title: 'Nosotros',
  description: 'Conoce más sobre el Colegio Carlo Acutis Salzano, nuestra misión, visión, valores y más de 20 años de experiencia educativa.',
}

export default function NosotrosPage() {
  const values = [
    {
      icon: Heart,
      title: 'Respeto',
      description: 'Valoramos la dignidad y los derechos de cada persona.'
    },
    {
      icon: Target,
      title: 'Excelencia',
      description: 'Buscamos la mejora continua en todos nuestros procesos.'
    },
    {
      icon: Users,
      title: 'Responsabilidad',
      description: 'Asumimos compromisos y cumplimos con nuestras obligaciones.'
    },
    {
      icon: Award,
      title: 'Integridad',
      description: 'Actuamos con honestidad y transparencia en todo momento.'
    }
  ]

  const achievements = [
    'Más de 1000 egresados exitosos',
    'Premio a la Excelencia Educativa 2023',
    'Certificación ISO 9001:2015',
    'Reconocimiento del Ministerio de Educación',
    'Participación en olimpiadas académicas',
    'Proyectos de investigación destacados'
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
              Sobre <span className="text-secondary-400">Nosotros</span>
            </h1>
            <p className="text-xl max-w-3xl mx-auto">
              Más de 20 años formando líderes del futuro con excelencia académica y valores sólidos.
            </p>
          </div>
        </div>
      </section>

      {/* Historia */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Nuestra Historia
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Fundado en el año 2000, el Colegio Carlo Acutis Salzano nació con la visión de brindar una educación integral que combine la excelencia académica con la formación en valores.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Desde nuestros inicios, hemos mantenido un compromiso inquebrantable con la calidad educativa, adaptándonos a los cambios tecnológicos y sociales para preparar a nuestros estudiantes para los desafíos del futuro.
              </p>
              <p className="text-lg text-gray-600">
                Hoy, somos reconocidos como una de las instituciones educativas más prestigiosas de la región, con egresados que destacan en las mejores universidades y empresas del país.
              </p>
            </div>
            <div className="relative">
              <div className="w-full h-96 bg-gray-200 rounded-2xl flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <Clock size={64} className="mx-auto mb-4" />
                  <p className="text-lg">Imagen del Colegio</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Misión y Visión */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Misión */}
            <div className="card p-8">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-6">
                <Target size={32} className="text-primary-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Nuestra Misión
              </h3>
              <p className="text-gray-600 text-lg">
                Formar estudiantes integrales con excelencia académica, valores sólidos y habilidades para el siglo XXI, preparándolos para ser líderes responsables y ciudadanos comprometidos con el desarrollo de la sociedad.
              </p>
            </div>

            {/* Visión */}
            <div className="card p-8">
              <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mb-6">
                <Eye size={32} className="text-secondary-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Nuestra Visión
              </h3>
              <p className="text-gray-600 text-lg">
                Ser reconocidos como la institución educativa líder en la formación de estudiantes exitosos, innovadores y comprometidos con el desarrollo sostenible de nuestro país.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nuestros Valores
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Los valores que guían nuestra labor educativa y forman el carácter de nuestros estudiantes.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="card p-6 text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon size={32} className="text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Logros */}
      <section className="section-padding bg-primary-600 text-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Nuestros Logros
            </h2>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              A lo largo de más de 20 años, hemos alcanzado importantes logros que avalan nuestra calidad educativa.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="flex items-center space-x-3">
                <CheckCircle size={20} className="text-secondary-400 flex-shrink-0" />
                <span className="text-lg">{achievement}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipo Directivo */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Equipo Directivo
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Conoce a los profesionales que lideran nuestra institución educativa.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card p-6 text-center">
              <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4"></div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Dr. Carlos Mendoza
              </h3>
              <p className="text-primary-600 font-medium mb-2">Director General</p>
              <p className="text-gray-600">
                Doctor en Educación con más de 15 años de experiencia en gestión educativa.
              </p>
            </div>
            
            <div className="card p-6 text-center">
              <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4"></div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Lic. María Torres
              </h3>
              <p className="text-primary-600 font-medium mb-2">Subdirectora Académica</p>
              <p className="text-gray-600">
                Especialista en currículo y metodologías educativas innovadoras.
              </p>
            </div>
            
            <div className="card p-6 text-center">
              <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4"></div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Lic. Roberto Silva
              </h3>
              <p className="text-primary-600 font-medium mb-2">Coordinador de Disciplina</p>
              <p className="text-gray-600">
                Psicólogo educativo especializado en desarrollo socioemocional.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  )
} 