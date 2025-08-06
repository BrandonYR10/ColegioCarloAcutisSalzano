'use client'

import Image from 'next/image'
import Link from 'next/link'
import { BookOpen, Users, Award, Clock, CheckCircle, ArrowRight } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import ImageCarousel from '@/components/ImageCarousel'
import { useState } from 'react'

export default function HomePage() {
  const [currentImage, setCurrentImage] = useState(0)
  
  const features = [
    {
      icon: BookOpen,
      title: 'Excelencia Académica',
      description: 'Programa educativo de alta calidad con metodologías innovadoras.'
    },
    {
      icon: Users,
      title: 'Formación Integral',
      description: 'Desarrollo de habilidades sociales, emocionales y cognitivas.'
    },
    {
      icon: Award,
      title: 'Reconocimientos',
      description: 'Premios y certificaciones que avalan nuestra calidad educativa.'
    },
    {
      icon: Clock,
      title: 'Más de 20 Años',
      description: 'Experiencia formando líderes del futuro en nuestra comunidad.'
    }
  ]

  const levels = [
    {
      name: 'Inicial',
      description: '3 a 5 años',
      features: ['Desarrollo psicomotor', 'Estimulación temprana', 'Juego como aprendizaje'],
      color: 'bg-blue-500'
    },
    {
      name: 'Primaria',
      description: '6 a 11 años',
      features: ['Fundamentos académicos', 'Desarrollo de valores', 'Actividades extracurriculares'],
      color: 'bg-green-500'
    },
    {
      name: 'Secundaria',
      description: '12 a 16 años',
      features: ['Preparación universitaria', 'Liderazgo estudiantil', 'Proyectos de investigación'],
      color: 'bg-purple-500'
    }
  ]

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative text-white min-h-screen flex items-center">
        {/* Carrusel de fondo */}
        <div className="absolute inset-0 z-0">
          <ImageCarousel 
            currentImage={currentImage}
            onCurrentImageChange={setCurrentImage}
          />
        </div>
        
        {/* Overlay para mejorar legibilidad del texto */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-600/70 to-primary-800/70 z-10"></div>
        
        {/* Contenido */}
        <div className="container-custom section-padding relative z-20">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Formando <span className="text-secondary-400">Futuros Líderes</span>
            </h1>
            <p className="text-xl mb-8 text-gray-100">
              Somos una institución educativa comprometida con la excelencia académica y la formación integral de nuestros estudiantes desde inicial hasta secundaria.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/matricula" className="btn-secondary">
                Matricular Ahora
              </Link>
              <Link href="/nosotros" className="btn-primary bg-transparent border-2 border-white hover:bg-white hover:text-primary-600">
                Conoce Más
              </Link>
            </div>
          </div>
        </div>
        
        {/* Controles del carrusel */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-4">
          <button 
            onClick={() => setCurrentImage(0)}
            className={`w-3 h-3 rounded-full transition-all duration-200 ${
              currentImage === 0 
                ? 'bg-white' 
                : 'bg-white bg-opacity-50 hover:bg-opacity-75'
            }`}
            aria-label="Ir a imagen 1"
          />
          <button 
            onClick={() => setCurrentImage(1)}
            className={`w-3 h-3 rounded-full transition-all duration-200 ${
              currentImage === 1 
                ? 'bg-white' 
                : 'bg-white bg-opacity-50 hover:bg-opacity-75'
            }`}
            aria-label="Ir a imagen 2"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ¿Por qué elegirnos?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nuestro compromiso es brindar una educación de calidad que prepare a nuestros estudiantes para los desafíos del futuro.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card p-6 text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon size={32} className="text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Niveles Educativos */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Niveles Educativos
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ofrecemos una educación integral desde los primeros años hasta la preparación universitaria.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {levels.map((level, index) => (
              <div key={index} className="card p-8 text-center">
                <div className={`w-20 h-20 ${level.color} rounded-full flex items-center justify-center mx-auto mb-6`}>
                  <span className="text-white text-2xl font-bold">{level.name[0]}</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {level.name}
                </h3>
                <p className="text-gray-600 mb-6">
                  {level.description}
                </p>
                <ul className="space-y-2 text-left">
                  {level.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-2">
                      <CheckCircle size={16} className="text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link 
                  href="/niveles" 
                  className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-semibold mt-6"
                >
                  <span>Saber más</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ¿Listo para formar parte de nuestra familia?
          </h2>
          <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
            Las matrículas están abiertas. Contáctanos para más información sobre nuestros programas educativos.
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