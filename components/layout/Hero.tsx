import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-pink-50 via-white to-primary-50 py-16 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-pink-200/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary-200/30 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6 leading-tight">
              Смачна їжа
              <br />
              <span className="bg-gradient-to-r from-primary-600 to-pink-600 bg-clip-text text-transparent">
                за 30 хвилин!
              </span>
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Обирайте з широкого асортименту страв: гриль, піца, бургери, паста та багато іншого.
              Готуємо з любов&apos;ю, доставляємо швидко! 🚀
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={() => {
                  document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-gradient-to-r from-primary-500 to-pink-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-primary-600 hover:to-pink-600 transition-all shadow-xl hover:shadow-2xl hover:scale-105"
              >
                Переглянути меню 🍽️
              </button>
              <a
                href="https://t.me/Smachnooo_bot"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-primary-600 border-2 border-primary-500 px-8 py-4 rounded-xl font-bold text-lg hover:bg-primary-50 transition-all shadow-lg hover:shadow-xl hover:scale-105"
              >
                Замовити в Telegram 📱
              </a>
            </div>

            {/* Features */}
            <div className="mt-12 grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-4xl mb-2">⚡</div>
                <p className="text-sm font-semibold text-gray-700">Швидка доставка</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-2">✨</div>
                <p className="text-sm font-semibold text-gray-700">Свіжі продукти</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-2">💝</div>
                <p className="text-sm font-semibold text-gray-700">Готуємо з любов&apos;ю</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="flex-1 relative">
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-pink-400 rounded-full blur-2xl opacity-30 animate-pulse"></div>
              <Image
                src="/images/banner.png"
                alt="YumYum Food"
                fill
                className="object-contain relative z-10 drop-shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
