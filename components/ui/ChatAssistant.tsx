'use client';

import { useState } from 'react';
import { X, Send, Bot } from 'lucide-react';
import { getAllDishes } from '@/lib/utils/dishUtils';

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

interface ChatAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ChatAssistant({ isOpen, onClose }: ChatAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Вітаю! 👋 Я ваш ШІ-асистент YumYum.\n\nЯ можу допомогти вам:\n• Обрати страву за настроєм чи смаками\n• Порадити поєднання страв і напоїв\n• Відповісти на питання про меню\n• Надати інформацію про доставку\n\nПросто напишіть ваше питання, і я з радістю допоможу! 😊',
      isBot: true,
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  if (!isOpen) return null;

  // Розширена логіка асистента з природною розмовою
  const getRecommendation = (userMessage: string): string => {
    const messageLower = userMessage.toLowerCase();
    const dishes = getAllDishes();
    
    // Привітання
    if (messageLower.match(/^(привіт|здрастуй|добрий день|хай|hello|hi)/)) {
      return 'Привіт! 😊 Радий вас бачити!\n\nЯ можу допомогти з вибором страв, розповісти про наше меню або відповісти на ваші питання.\n\nЩо вас цікавить?';
    }
    
    // Подяка
    if (messageLower.match(/(дякую|спасибі|thank|thanks)/)) {
      return 'Завжди радий допомогти! 😊\n\nЯкщо у вас виникнуть ще питання - просто напишіть мені. Смачного! 🍽️';
    }
    
    // Загальні питання
    if (messageLower.match(/(хто ти|що ти|who are you)/)) {
      return 'Я - ШІ-асистент YumYum! 🤖\n\nМоя місія - допомагати вам обирати найсмачніші страви та відповідати на всі ваші питання про наш ресторан.\n\nЯ маю доступ до всього нашого меню і знаю всі деталі про кожну страву. Також можу порадити ідеальні поєднання страв і напоїв.\n\nЧим можу бути корисним?';
    }

    // Рекомендації за настроєм
    if (messageLower.includes('веселий') || messageLower.includes('радісний') || messageLower.includes('святковий')) {
      return '🎉 Для святкового настрою рекомендую:\n\n• Піца м\'ясна - для компанії\n• Десерт кохання - додасть романтики\n• Коктейль Пікмі - яскравий і солодкий!\n\nЩо обираєте?';
    }

    if (messageLower.includes('сумний') || messageLower.includes('грустний') || messageLower.includes('погано')) {
      return '🤗 Розумію... Ось що підійме настрій:\n\n• Десерт "Темна ніч" - шоколад завжди допомагає\n• Бургер "Чікен & Фрі" - комфортна їжа\n• Секрет Чіміна - авторський напій від шефа\n\nОбирайте щось смачненьке!';
    }

    if (messageLower.includes('голодний') || messageLower.includes('дуже хочу їсти')) {
      return '🍴 Розумію голод! Пропоную ситні варіанти:\n\n• М\'ясо з овочами гриль - соковите і поживне\n• Бургер з беконом - максимум задоволення\n• Піца пепероні - класика завжди працює\n\nВибирайте!';
    }

    if (messageLower.includes('легке') || messageLower.includes('дієта') || messageLower.includes('здорове')) {
      return '🥗 Для легкого перекусу маємо:\n\n• Салат "Цезар" - класика\n• Овочі гриль - корисно та смачно\n• Салат "Садовий" - свіжість у чистому вигляді\n\nБудьте здорові!';
    }

    // Рекомендації до напоїв
    if (messageLower.includes('пікмі') || messageLower.includes('коктейль')) {
      return '🍹 До коктейлю Пікмі чудово підходить:\n\n• Десерт шоколадний - контраст смаків\n• Салат "Версаль" - легке доповнення\n• Паста з сиром чеддер - поєднання смаків\n\nСпробуйте!';
    }

    if (messageLower.includes('секрет') || messageLower.includes('чімін')) {
      return '✨ До "Секрету Чіміна" рекомендую:\n\n• Бургер "Біф & Фрі" - ідеальна пара\n• Піца три перці - пікантність\n• М\'ясо з овочами гриль - преміум вибір';
    }

    if (messageLower.includes('сігма')) {
      return '💙 До "Сігма бой" підходить:\n\n• Паста з морепродуктами - морська тематика\n• Риба з овочами гриль - свіжість океану\n• Салат "Садовий" - легкість і свіжість';
    }

    // Загальні запитання
    if (messageLower.includes('піца')) {
      const pizzas = dishes.filter(d => d.category === 'Піца');
      return `🍕 У нас є ${pizzas.length} види піци:\n\n${pizzas.map(p => `• ${p.name} - ${p.price} ₴`).join('\n')}\n\nВсі піци з хрусткою скоринкою та якісними інгредієнтами!`;
    }

    if (messageLower.includes('бургер')) {
      const burgers = dishes.filter(d => d.category === 'Бургери');
      return `🍔 Наші бургери:\n\n${burgers.map(b => `• ${b.name} - ${b.price} ₴`).join('\n')}\n\nВсі з картоплею фрі або цибулевими кільцями!`;
    }

    if (messageLower.includes('десерт')) {
      const desserts = dishes.filter(d => d.category === 'Десерти');
      return `🍰 Солодкі десерти:\n\n${desserts.map(d => `• ${d.name} - ${d.price} ₴`).join('\n')}\n\nІдеальне завершення обіду!`;
    }

    // Ціни та акції
    if (messageLower.includes('знижк') || messageLower.includes('акц') || messageLower.includes('промо')) {
      return '🎁 Наразі у нас діють такі пропозиції:\n\n• При замовленні від 1000 ₴ - безкоштовна доставка\n• Комбо "Бургер + Напій" зі знижкою 50 ₴\n• Третя піца у подарунок при замовленні двох!\n\nЗдійснюйте замовлення!';
    }

    // Доставка
    if (messageLower.includes('доставк') || messageLower.includes('час') || messageLower.includes('швидко')) {
      return '🚚 Інформація про доставку:\n\n• Середній час: 30-45 хвилин\n• Безкоштовна доставка від 1000 ₴\n• Працюємо з 10:00 до 23:00\n• Доставляємо по всьому місту!\n\nОформляйте замовлення!';
    }

    // Оплата
    if (messageLower.match(/(оплат|платит|заплатити|payment|pay)/)) {
      return '💳 Способи оплати:\n\n• 💵 Готівка - при отриманні замовлення\n• 💳 Картка кур\'єру - термінал при доставці\n\nОбидва способи зручні та безпечні! Обирайте той, що вам більше підходить.\n\nЯкщо у вас є питання щодо оплати - пишіть!';
    }
    
    // Питання про ціни
    if (messageLower.match(/(скільки коштує|ціна|price|вартість)/)) {
      return '💰 Наші ціни:\n\n• Гриль: від 250 ₴\n• Бургери: від 350 ₴\n• Піца: від 300 ₴\n• Паста: від 250 ₴\n• Салати: від 250 ₴\n• Десерти: від 200 ₴\n• Напої: 300 ₴\n\nМожу розповісти детальніше про конкретну категорію! Про що цікавитесь?';
    }
    
    // Питання про рекомендації
    if (messageLower.match(/(що порадиш|що краще|що замовити|рекоменду)/)) {
      return '🤔 З радістю допоможу з вибором!\n\nЩоб дати найкращу рекомендацію, розкажіть:\n• Який у вас настрій сьогодні?\n• Хочете щось легке чи ситне?\n• Є улюблені страви або інгредієнти?\n• Для себе чи компанії замовляєте?\n\nІ я підберу ідеальний варіант! 😊';
    }
    
    // Запитання про меню
    if (messageLower.match(/(меню|menu|що є|що маєте|асортимент)/)) {
      const categories = ['Гриль', 'Бургери', 'Піца', 'Паста', 'Салати', 'Десерти', 'Напої'];
      return `📖 Наше меню складається з ${categories.length} категорій:\n\n${categories.map(c => `• ${c}`).join('\n')}\n\nУ кожній категорії є 3 смачні страви!\n\nХочете дізнатися більше про конкретну категорію? Просто напишіть її назву!`;
    }

    // Пошук конкретної страви в меню
    const foundDish = dishes.find(d => 
      messageLower.includes(d.name.toLowerCase())
    );
    
    if (foundDish) {
      return `Чудовий вибір! 😊\n\n🍽️ **${foundDish.name}**\n\n${foundDish.desc}\n\n💰 Ціна: ${foundDish.price} ₴\n${foundDish.weight ? `⚖️ Вага: ${foundDish.weight}г\n` : ''}${foundDish.ingredients ? `\n📝 Склад: ${foundDish.ingredients.join(', ')}\n` : ''}\nРекомендую спробувати! Щоб замовити - просто додайте страву в кошик на сайті.\n\nМожу порадити щось ще?`;
    }
    
    // Загальні розмовні фрази
    if (messageLower.match(/(добре|окей|ok|зрозуміло|ясно)/)) {
      return 'Чудово! 😊\n\nЯкщо виникнуть ще питання - я тут, пишіть!\n\nСмачного вам! 🍽️';
    }
    
    if (messageLower.match(/(допоможи|help|не знаю що обрати)/)) {
      return 'Звісно допоможу! 🤗\n\nДавайте разом підберемо щось смачне!\n\nРозкажіть:\n• Який у вас настрій? (веселий, спокійний, втомлений)\n• Хочете легке чи ситне?\n• М\'ясо, риба чи овочі?\n• А може десерт? 🍰\n\nНапишіть що завгодно, і я підкажу ідеальний варіант!';
    }
    
    // Відповідь за замовчуванням - більш природна
    return `Цікаве питання! 🤔\n\nЯ тут, щоб допомогти вам з:\n\n🍽️ **Вибором страв**\n"Що замовити для романтичної вечері?"\n"Хочу щось легке та корисне"\n\n📖 **Інформацією про меню**\n"Які у вас бургери?"\n"Розкажи про десерти"\n\n🚚 **Доставкою та оплатою**\n"Скільки коштує доставка?"\n"Як можна оплатити?"\n\n💡 **Рекомендаціями**\n"Що підходить до коктейлю?"\n"Порадь щось смачне!"\n\nПросто напишіть своє питання природною мовою, і я з радістю відповім! 😊`;
  };

  const handleSend = () => {
    if (!inputText.trim()) return;

    // Додаємо повідомлення користувача
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      isBot: false,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Симуляція відповіді бота з затримкою
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getRecommendation(inputText),
        isBot: true,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000);

    /*
     * ІНТЕГРАЦІЯ З РЕАЛЬНИМ ШІ API:
     * 
     * Щоб підключити справжній ШІ (наприклад, OpenAI API):
     * 
     * 1. Встановіть бібліотеку: npm install openai
     * 
     * 2. Замініть setTimeout вище на:
     * 
     * import OpenAI from 'openai';
     * const openai = new OpenAI({ apiKey: process.env.NEXT_PUBLIC_OPENAI_KEY });
     * 
     * const response = await openai.chat.completions.create({
     *   model: "gpt-3.5-turbo",
     *   messages: [
     *     {
     *       role: "system",
     *       content: "Ти асистент ресторану YumYum. Допомагаєш обирати страви за настроєм та смаком."
     *     },
     *     {
     *       role: "user",
     *       content: inputText
     *     }
     *   ],
     * });
     * 
     * const botResponse: Message = {
     *   id: (Date.now() + 1).toString(),
     *   text: response.choices[0].message.content || 'Вибачте, не зрозумів',
     *   isBot: true,
     *   timestamp: new Date(),
     * };
     * 
     * 3. Додайте NEXT_PUBLIC_OPENAI_KEY в .env.local
     */
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-end p-4 pointer-events-none">
      <div className="bg-white rounded-3xl w-full max-w-md h-[600px] shadow-2xl flex flex-col pointer-events-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary-500 to-pink-500 text-white px-6 py-4 flex items-center justify-between rounded-t-3xl">
          <div className="flex items-center gap-3">
            <Bot className="w-6 h-6" />
            <div>
              <h3 className="font-bold">ШІ-Асистент</h3>
              <p className="text-xs text-white/80">Завжди на зв&apos;язку</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  message.isBot
                    ? 'bg-white text-gray-800 shadow-sm'
                    : 'bg-gradient-to-r from-primary-500 to-pink-500 text-white'
                }`}
              >
                {message.isBot && (
                  <div className="flex items-center gap-2 mb-1">
                    <Bot className="w-4 h-4" />
                    <span className="text-xs font-semibold">ШІ-Асистент</span>
                  </div>
                )}
                <p className="text-sm whitespace-pre-line leading-relaxed">
                  {message.text}
                </p>
                <p className={`text-xs mt-1 ${message.isBot ? 'text-gray-500' : 'text-white/70'}`}>
                  {message.timestamp.toLocaleTimeString('uk-UA', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white text-gray-800 shadow-sm rounded-2xl px-4 py-3">
                <div className="flex items-center gap-2">
                  <Bot className="w-4 h-4" />
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="p-4 border-t border-gray-200 bg-white rounded-b-3xl">
          <div className="flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Напишіть ваше запитання..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <button
              onClick={handleSend}
              disabled={!inputText.trim()}
              className="bg-gradient-to-r from-primary-500 to-pink-500 text-white p-3 rounded-xl hover:from-primary-600 hover:to-pink-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
