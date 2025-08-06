'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface ImageCarouselProps {
  showControls?: boolean
  onImageChange?: (index: number) => void
  currentImage?: number
  onCurrentImageChange?: (index: number) => void
}

const ImageCarousel = ({ 
  showControls = false, 
  onImageChange,
  currentImage: externalCurrentImage,
  onCurrentImageChange 
}: ImageCarouselProps) => {
  const [internalCurrentImage, setInternalCurrentImage] = useState(0)
  
  const currentImage = externalCurrentImage !== undefined ? externalCurrentImage : internalCurrentImage
  
  const images = [
    '/portada1.png',
    '/portada2.png'
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      const nextImage = (currentImage + 1) % images.length
      if (externalCurrentImage === undefined) {
        setInternalCurrentImage(nextImage)
      }
      onCurrentImageChange?.(nextImage)
      onImageChange?.(nextImage)
    }, 3000) // Cambia imagen cada 3 segundos

    return () => clearInterval(interval)
  }, [currentImage, images.length, externalCurrentImage, onCurrentImageChange, onImageChange])

  const nextImage = () => {
    const next = (currentImage + 1) % images.length
    if (externalCurrentImage === undefined) {
      setInternalCurrentImage(next)
    }
    onCurrentImageChange?.(next)
    onImageChange?.(next)
  }

  const prevImage = () => {
    const prev = (currentImage - 1 + images.length) % images.length
    if (externalCurrentImage === undefined) {
      setInternalCurrentImage(prev)
    }
    onCurrentImageChange?.(prev)
    onImageChange?.(prev)
  }

  const goToImage = (index: number) => {
    if (externalCurrentImage === undefined) {
      setInternalCurrentImage(index)
    }
    onCurrentImageChange?.(index)
    onImageChange?.(index)
  }

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Imágenes del carrusel */}
      {images.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentImage ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Image
            src={image}
            alt={`Imagen ${index + 1} del colegio`}
            fill
            className="object-cover"
            priority={index === 0}
          />
        </div>
      ))}

      {/* Controles opcionales */}
      {showControls && (
        <>
          {/* Botones de navegación */}
          <button
            onClick={prevImage}
            className="absolute left-2 md:left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all duration-200 backdrop-blur-sm"
            aria-label="Imagen anterior"
          >
            <ChevronLeft size={20} className="md:w-6 md:h-6" />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-2 md:right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all duration-200 backdrop-blur-sm"
            aria-label="Imagen siguiente"
          >
            <ChevronRight size={20} className="md:w-6 md:h-6" />
          </button>

          {/* Indicadores */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => goToImage(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentImage
                    ? 'bg-white'
                    : 'bg-white bg-opacity-50 hover:bg-opacity-75'
                }`}
                aria-label={`Ir a imagen ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default ImageCarousel 