import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaWhatsapp, FaTimes } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function WhatsAppButton() {
  const [show, setShow] = useState(false)
  const [tooltipVisible, setTooltipVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => {
      setShow(true)
      // Show tooltip briefly on load
      setTimeout(() => setTooltipVisible(true), 500)
      setTimeout(() => setTooltipVisible(false), 4000)
    }, 2000)
    return () => clearTimeout(t)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="fixed bottom-6 right-6 z-50 flex items-end gap-3"
        >
          {/* Tooltip */}
          <AnimatePresence>
            {tooltipVisible && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-[#1A1A1A] border border-[#C9A84C]/30 px-4 py-3 shadow-xl mb-1 max-w-[180px]"
              >
                <p className="font-body text-xs text-[#F5F0E8] leading-snug">¡Escríbenos por WhatsApp!</p>
                <p className="font-body text-[10px] text-[#A0A0A0] mt-1">Respuesta rápida</p>
                <button
                  onClick={() => setTooltipVisible(false)}
                  className="absolute top-1 right-1 text-[#A0A0A0] hover:text-[#C9A84C] p-1"
                  aria-label="Cerrar"
                >
                  <FaTimes size={8} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Button */}
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contactar por WhatsApp"
            className="w-14 h-14 bg-[#25D366] hover:bg-[#1db954] rounded-full flex items-center justify-center shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:shadow-[0_6px_30px_rgba(37,211,102,0.6)] transition-all duration-300"
            onMouseEnter={() => setTooltipVisible(true)}
            onMouseLeave={() => setTooltipVisible(false)}
          >
            <FaWhatsapp className="text-white text-2xl" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
