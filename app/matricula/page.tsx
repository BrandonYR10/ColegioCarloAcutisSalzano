import type { Metadata } from 'next'
import { Calendar, FileText, DollarSign, Clock, CheckCircle, Phone, Mail, MapPin, Send } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

export const metadata: Metadata = {
  title: 'Matrícula',
  description: 'Información sobre el proceso de matrícula, requisitos, costos y fechas importantes. Matrículas abiertas para todos los niveles educativos.',
}

export default function MatriculaPage() {
  const requisitos = [
    'DNI del estudiante (original y copia)',
    'DNI de los padres o apoderados (original y copia)',
    'Certificado de estudios del año anterior',
    'Constancia de no adeudo del colegio anterior',
    'Certificado médico reciente',
    'Fotografías tamaño carné (4 unidades)',
    'Libreta de notas del año anterior',
    'Certificado de vacunas actualizado'
  ]

  const fechas = [
    {
      fecha: '15 de Enero',
      evento: 'Inicio de matrículas para estudiantes nuevos',
      descripcion: 'Apertura del proceso de matrícula para todos los niveles'
    },
    {
      fecha: '20 de Enero',
      evento: 'Evaluación de nivel para estudiantes nuevos',
      descripcion: 'Evaluación diagnóstica para ubicación en el nivel correspondiente'
    },
    {
      fecha: '25 de Enero',
      evento: 'Entrega de resultados de evaluación',
      descripcion: 'Comunicación de resultados y nivel asignado'
    },
    {
      fecha: '30 de Enero',
      evento: 'Cierre de matrículas',
      descripcion: 'Fecha límite para completar el proceso de matrícula'
    },
    {
      fecha: '5 de Febrero',
      evento: 'Inicio de clases',
      descripcion: 'Bienvenida y primer día de clases'
    }
  ]

  const costos = [
    {
      concepto: 'Matrícula Anual',
      monto: 'S/. 500',
      descripcion: 'Pago único al inicio del año escolar'
    },
    {
      concepto: 'Pensión Mensual',
      monto: 'S/. 350',
      descripcion: 'Pago mensual durante el año escolar'
    },
    {
      concepto: 'Materiales de Estudio',
      monto: 'S/. 200',
      descripcion: 'Libros y materiales educativos'
    },
    {
      concepto: 'Actividades Extracurriculares',
      monto: 'S/. 100',
      descripcion: 'Deportes, arte y talleres especializados'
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
              Proceso de <span className="text-secondary-400">Matrícula</span>
            </h1>
            <p className="text-xl max-w-3xl mx-auto">
              Las matrículas están abiertas para todos los niveles educativos. Te guiamos paso a paso en el proceso.
            </p>
          </div>
        </div>
      </section>

      {/* Información General */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                ¿Por qué elegirnos?
              </h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <CheckCircle size={24} className="text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Excelencia Académica</h3>
                    <p className="text-gray-600">Programa educativo de alta calidad con metodologías innovadoras.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle size={24} className="text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Formación Integral</h3>
                    <p className="text-gray-600">Desarrollo de habilidades sociales, emocionales y cognitivas.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle size={24} className="text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Instalaciones Modernas</h3>
                    <p className="text-gray-600">Ambientes diseñados para optimizar el aprendizaje.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle size={24} className="text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Docentes Calificados</h3>
                    <p className="text-gray-600">Profesionales especializados con experiencia en educación.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="w-full h-96 bg-gray-200 rounded-2xl flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <FileText size={64} className="mx-auto mb-4" />
                  <p className="text-lg">Imagen del Proceso</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Requisitos */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Requisitos de Matrícula
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Documentos necesarios para completar el proceso de matrícula exitosamente.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {requisitos.map((requisito, index) => (
              <div key={index} className="flex items-center space-x-3 bg-white p-4 rounded-lg shadow-sm">
                <CheckCircle size={20} className="text-green-500 flex-shrink-0" />
                <span className="text-gray-700">{requisito}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fechas Importantes */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Fechas Importantes
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Cronograma del proceso de matrícula para el año escolar 2024.
            </p>
          </div>
          
          <div className="space-y-6">
            {fechas.map((fecha, index) => (
              <div key={index} className="card p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Calendar size={24} className="text-primary-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-2">
                      <span className="text-lg font-semibold text-primary-600">{fecha.fecha}</span>
                      <span className="text-sm bg-primary-100 text-primary-600 px-3 py-1 rounded-full">
                        {index + 1}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {fecha.evento}
                    </h3>
                    <p className="text-gray-600">
                      {fecha.descripcion}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Costos */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Inversión Educativa
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Costos transparentes y accesibles para una educación de calidad.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {costos.map((costo, index) => (
              <div key={index} className="card p-6 text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <DollarSign size={32} className="text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {costo.concepto}
                </h3>
                <p className="text-2xl font-bold text-primary-600 mb-2">
                  {costo.monto}
                </p>
                <p className="text-gray-600 text-sm">
                  {costo.descripcion}
                </p>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <div className="bg-primary-600 text-white p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">
                Descuentos Disponibles
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <p className="text-3xl font-bold text-secondary-400">20%</p>
                  <p className="text-primary-100">Hermanos</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-secondary-400">15%</p>
                  <p className="text-primary-100">Pago adelantado</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-secondary-400">10%</p>
                  <p className="text-primary-100">Personal de salud</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Formulario de Contacto */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Solicita Información
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Completa el formulario y nos pondremos en contacto contigo para resolver todas tus dudas sobre el proceso de matrícula.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                    <Phone size={24} className="text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Teléfono</h3>
                    <p className="text-gray-600">+51 1 234-5678</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                    <Mail size={24} className="text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Email</h3>
                    <p className="text-gray-600">matricula@colegioexcelencia.edu.pe</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                    <MapPin size={24} className="text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Dirección</h3>
                    <p className="text-gray-600">Av. Principal 123, Lima, Perú</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="card p-8">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nombres
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Ingresa tus nombres"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Apellidos
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Ingresa tus apellidos"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="tu@email.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="+51 999 999 999"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nivel de Interés
                  </label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                    <option>Selecciona un nivel</option>
                    <option>Inicial (3-5 años)</option>
                    <option>Primaria (6-11 años)</option>
                    <option>Secundaria (12-16 años)</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mensaje
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Cuéntanos sobre tus necesidades específicas..."
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="w-full btn-primary flex items-center justify-center space-x-2"
                >
                  <Send size={20} />
                  <span>Enviar Solicitud</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  )
} 