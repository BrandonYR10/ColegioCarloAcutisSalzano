import Link from 'next/link'
import Image from 'next/image'
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Youtube, href: '#', label: 'Youtube' },
  ]

  const quickLinks = [
    { name: 'Inicio', href: '/' },
    { name: 'Nosotros', href: '/nosotros' },
    { name: 'Niveles Educativos', href: '/niveles' },
    { name: 'Matrícula', href: '/matricula' },
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Información del Colegio */}
          <div className="lg:col-span-2">
                        <div className="flex items-center space-x-3 mb-4">
              <div className="relative w-12 h-12">
                <Image
                  src="/logo.png"
                  alt="Logo Colegio Carlo Acutis Salzano"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold">Colegio Carlo Acutis Salzano</h3>
                <p className="text-sm text-gray-400">Formando Futuros Líderes</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Somos una institución educativa comprometida con la excelencia académica y la formación integral de nuestros estudiantes desde inicial hasta secundaria.
            </p>
            
            {/* Información de contacto */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin size={20} className="text-primary-400" />
                <span className="text-gray-300">Av. Principal 123, Lima, Perú</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={20} className="text-primary-400" />
                <span className="text-gray-300">+51 1 234-5678</span>
              </div>
                             <div className="flex items-center space-x-3">
                 <Mail size={20} className="text-primary-400" />
                 <span className="text-gray-300">info@colegiocarloacutis.edu.pe</span>
               </div>
            </div>
          </div>

          {/* Enlaces Rápidos */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-primary-400 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Redes Sociales */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Síguenos</h4>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center text-gray-300 hover:text-primary-400 hover:bg-gray-700 transition-all duration-200"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
            
            <div className="mt-6">
              <h5 className="font-semibold mb-2">Horarios de Atención</h5>
              <p className="text-gray-300 text-sm">
                Lunes a Viernes: 8:00 AM - 4:00 PM<br />
                Sábados: 8:00 AM - 12:00 PM
              </p>
            </div>
          </div>
        </div>

        {/* Línea divisoria */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
                         <p className="text-gray-400 text-sm">
               © 2024 Colegio Carlo Acutis Salzano. Todos los derechos reservados.
             </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacidad" className="text-gray-400 hover:text-primary-400 text-sm">
                Política de Privacidad
              </Link>
              <Link href="/terminos" className="text-gray-400 hover:text-primary-400 text-sm">
                Términos y Condiciones
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer 