export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-primary-500 to-pink-500 text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              🍽️ YumYum
            </h3>
            <p className="text-white/90 leading-relaxed">
              Доставка найсмачніших страв прямо до ваших дверей. 
              Свіжі інгредієнти, швидка доставка, доступні ціни!
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-bold mb-4">Контакти</h3>
            <ul className="space-y-2 text-white/90">
              <li>📍 м. Київ, вул. Смачна, 123</li>
              <li>📞 +380 XX XXX XX XX</li>
              <li>✉️ info@yumyum.ua</li>
              <li>🕐 Пн-Нд: 10:00 - 23:00</li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-xl font-bold mb-4">Ми в соцмережах</h3>
            <div className="flex flex-col gap-3">
              <a
                href="https://t.me/Smachnooo_bot"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/90 hover:text-white transition-colors"
              >
                <span className="text-2xl">📱</span>
                <span>Telegram</span>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/90 hover:text-white transition-colors"
              >
                <span className="text-2xl">📸</span>
                <span>Instagram</span>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/90 hover:text-white transition-colors"
              >
                <span className="text-2xl">👍</span>
                <span>Facebook</span>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/20 pt-6 text-center text-white/80">
          <p className="mb-2">
            ❤️ Зроблено з любов&apos;ю для гурманів
          </p>
          <p className="text-sm">
            © 2024 YumYum. Всі права захищені.
          </p>
        </div>
      </div>
    </footer>
  );
}
