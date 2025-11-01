'use client';
import { useState, useRef, useEffect } from 'react';
import { Send, Bot, X } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

interface Question {
  id: number;
  text: string;
  answer: string;
}

//  63 питання
const allQuestions: Question[] = [
  { id: 1, text: 'Скільки калорій у М’ясі з овочами гриль?', answer: 'Близько 550 ккал на порцію.' },
  { id: 2, text: 'З чим краще поєднувати М’ясо з овочами гриль?', answer: 'Найкраще з салатом “Цезар” або Піца три перці.' },
  { id: 3, text: 'Яка рекомендована порція М’яса з овочами гриль?', answer: 'Оптимальна порція – 250-300 г.' },
  { id: 4, text: 'Скільки калорій у Рибі з овочами гриль?', answer: 'Приблизно 450 ккал на порцію.' },
  { id: 5, text: 'Який соус підходить до Риби з овочами гриль?', answer: 'Лимонний або йогуртовий соус.' },
  { id: 6, text: 'Яка порція Риби з овочами гриль для одного?', answer: '200-250 г риби з овочами.' },
  { id: 7, text: 'Чи підходять Овочі гриль для вегетаріанців?', answer: 'Так, страва повністю рослинна.' },
  { id: 8, text: 'Скільки часу готуються Овочі гриль?', answer: 'Близько 10 хв на грилі.' },
  { id: 9, text: 'Які овочі входять до складу Овочів гриль?', answer: 'Кабачки, баклажани, перець, морква та цибуля.' },
  { id: 10, text: 'Скільки калорій у Бургері "Чікен & Фрі"?', answer: 'Близько 600 ккал.' },
  { id: 11, text: 'З чим краще поєднувати Бургер "Чікен & Фрі"?', answer: 'З картоплею фрі та Пікмі коктейлем.' },
  { id: 12, text: 'Яка рекомендована порція Бургера "Чікен & Фрі"?', answer: '1 бургер з порцією фрі.' },
  { id: 13, text: 'Скільки калорій у Бургері "Біф & Фрі"?', answer: 'Приблизно 650 ккал.' },
  { id: 14, text: 'Який соус підходить до Бургера "Біф & Фрі"?', answer: 'Кетчуп та гірчичний соус.' },
  { id: 15, text: 'Яка порція Бургера "Біф & Фрі"?', answer: '1 бургер з порцією фрі.' },
  { id: 16, text: 'Скільки калорій у Бургері з беконом?', answer: 'Близько 700 ккал.' },
  { id: 17, text: 'Чим краще доповнити Бургер з беконом?', answer: 'З картоплею фрі та Пікмі коктейлем.' },
  { id: 18, text: 'Яка порція Бургера з беконом?', answer: '1 бургер з цибулевими кільцями.' },
  { id: 19, text: 'Скільки калорій у Піці три перці?', answer: 'Приблизно 500 ккал.' },
  { id: 20, text: 'Які інгредієнти у Піці три перці?', answer: 'Перець червоний, жовтий, гострий перець, сир.' },
  { id: 21, text: 'Яка оптимальна порція Піци три перці?', answer: '1/2 або 1/4 піци, залежно від апетиту.' },
  { id: 22, text: 'Скільки калорій у Піці пепероні?', answer: 'Близько 550 ккал.' },
  { id: 23, text: 'Які інгредієнти у Піці пепероні?', answer: 'Пепероні, сир, томатний соус.' },
  { id: 24, text: 'Яка рекомендована порція Піци пепероні?', answer: '1/4 або 1/2 піци.' },
  { id: 25, text: 'Скільки калорій у Піці м\'ясній?', answer: 'Приблизно 600 ккал.' },
  { id: 26, text: 'Які види м’яса у Піці м\'ясній?', answer: 'Бекон, курка, пепероні.' },
  { id: 27, text: 'Яка порція Піци м\'ясної оптимальна?', answer: '1/4 або 1/2 піци.' },
  { id: 28, text: 'Скільки калорій у Пікмі коктейлі?', answer: 'Близько 250 ккал.' },
  { id: 29, text: 'Які інгредієнти Пікмі коктейлю?', answer: 'Ягоди, молоко, морозиво.' },
  { id: 30, text: 'Яка порція Пікмі коктейлю?', answer: '200 мл.' },
  { id: 31, text: 'Скільки калорій у "Секреті Чіміна"?', answer: 'Близько 220 ккал.' },
  { id: 32, text: 'Які інгредієнти напою "Секрет Чіміна"?', answer: 'М’ята, сироп, лимон, газована вода.' },
  { id: 33, text: 'Яка порція "Секрету Чіміна"?', answer: '200 мл.' },
  { id: 34, text: 'Скільки калорій у "Сігма бой"?', answer: 'Приблизно 230 ккал.' },
  { id: 35, text: 'Які інгредієнти "Сігма бой"?', answer: 'Блакитний лікер, соки, газована вода.' },
  { id: 36, text: 'Яка порція "Сігма бой"?', answer: '200 мл.' },
  { id: 37, text: 'Скільки калорій у салаті "Цезар"?', answer: 'Близько 300 ккал.' },
  { id: 38, text: 'Які інгредієнти салату "Цезар"?', answer: 'Курка, салат, сир, сухарики, соус Цезар.' },
  { id: 39, text: 'Яка порція салату "Цезар"?', answer: '150-200 г.' },
  { id: 40, text: 'Скільки калорій у салаті "Садовий"?', answer: 'Приблизно 250 ккал.' },
  { id: 41, text: 'Які інгредієнти салату "Садовий"?', answer: 'Огірок, помідор, перець, салат, соус на вибір.' },
  { id: 42, text: 'Яка порція салату "Садовий"?', answer: '150-200 г.' },
  { id: 43, text: 'Скільки калорій у салаті "Версаль"?', answer: 'Приблизно 240 ккал.' },
  { id: 44, text: 'Які інгредієнти салату "Версаль"?', answer: 'Овочі, зелень, легкий соус.' },
  { id: 45, text: 'Яка порція салату "Версаль"?', answer: '150-200 г.' },
  { id: 46, text: 'Скільки калорій у Пасті з морепродуктами?', answer: 'Близько 350 ккал.' },
  { id: 47, text: 'Які морепродукти входять до Пасти з морепродуктами?', answer: 'Креветки, мідії, кальмари.' },
  { id: 48, text: 'Яка порція Пасти з морепродуктами?', answer: '200-250 г.' },
  { id: 49, text: 'Скільки калорій у Пасті "Домашня"?', answer: 'Близько 300 ккал.' },
  { id: 50, text: 'Які інгредієнти Пасти "Домашня"?', answer: 'Макарони, томатний соус, базилік.' },
  { id: 51, text: 'Яка порція Пасти "Домашня"?', answer: '200 г.' },
  { id: 52, text: 'Скільки калорій у Пасті з сиром чеддер?', answer: 'Близько 320 ккал.' },
  { id: 53, text: 'Які інгредієнти Пасти з сиром чеддер?', answer: 'Макарони, сир чеддер, зелень.' },
  { id: 54, text: 'Яка порція Пасти з сиром чеддер?', answer: '200-250 г.' },
  { id: 55, text: 'Скільки калорій у Десерті кохання?', answer: 'Близько 220 ккал.' },
  { id: 56, text: 'Які інгредієнти Десерту кохання?', answer: 'Шоколад, грецькі горіхи, крем.' },
  { id: 57, text: 'Яка порція Десерту кохання?', answer: '120 г.' },
  { id: 58, text: 'Скільки калорій у Десерті "Темна ніч"?', answer: 'Близько 210 ккал.' },
  { id: 59, text: 'Які інгредієнти Десерту "Темна ніч"?', answer: 'Шоколадний фондан, полуниця.' },
  { id: 60, text: 'Яка порція Десерту "Темна ніч"?', answer: '100-120 г.' },
  { id: 61, text: 'Скільки калорій у Десерті шоколадному?', answer: 'Близько 200 ккал.' },
  { id: 62, text: 'Які інгредієнти Десерту шоколадного?', answer: 'Шоколадний бісквіт, полуниця, крем.' },
  { id: 63, text: 'Яка порція Десерту шоколадного?', answer: '100-120 г.' },
];

const greetings = ['Привіт', 'Ку', 'Ку ку', 'Доброго дня', 'Доброго вечора'];

interface ChatAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ChatAssistant({ isOpen, onClose }: ChatAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: 'Вітаю! 👋 Я ваш ШІ-асистент YumYum.', isBot: true, timestamp: new Date() }
  ]);
  const [inputText, setInputText] = useState('');
  const [awaitingConfirmation, setAwaitingConfirmation] = useState(false);
  const [menuSent, setMenuSent] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const addBotMessage = (text: string) => {
    const botMessage: Message = { id: Date.now().toString(), text, isBot: true, timestamp: new Date() };
    setMessages(prev => [...prev, botMessage]);
  };

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMessage: Message = { id: Date.now().toString(), text: inputText, isBot: false, timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);

    const messageLower = inputText.toLowerCase().trim();

    setTimeout(() => {
      if (menuSent && !isNaN(Number(inputText))) {
        // Користувач вводить номер питання
        const qId = Number(inputText);
        const found = allQuestions.find(q => q.id === qId);
        if (found) addBotMessage(found.answer);
        else addBotMessage('❌ Невірний номер питання. Введіть номер із списку.');
      } else if (greetings.some(g => messageLower.includes(g.toLowerCase()))) {
        setAwaitingConfirmation(true);
        addBotMessage('Привіт! 👋 Я ваш ШІ-асистент YumYum.\nЯ можу надіслати список готових питань про меню та страви. Надіслати меню? (так/ні)');
      } else if (awaitingConfirmation && ['так', 'ok', 'ок'].includes(messageLower)) {
        setMenuSent(true);
        setAwaitingConfirmation(false);
        const menuText = 'Ось список питань:\n' + allQuestions.map(q => `${q.id}. ${q.text}`).join('\n') + '\n\nВведіть номер питання, щоб отримати відповідь.';
        addBotMessage(menuText);
      } else if (awaitingConfirmation && ['ні', 'не'].includes(messageLower)) {
        setAwaitingConfirmation(false);
        addBotMessage('Добре! Якщо передумаєте, напишіть "ку" або "привіт" для початку.');
      } else {
        addBotMessage('Цікаве питання! 🤔 Я можу допомогти обрати страву, розповісти про меню або порадити поєднання страв і напоїв.');
      }
    }, 500);

    setInputText('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-end p-4 pointer-events-none">
      <div className="bg-white rounded-3xl w-full max-w-md h-[600px] shadow-2xl flex flex-col pointer-events-auto">
        <div className="bg-gradient-to-r from-primary-500 to-pink-500 text-white px-6 py-4 flex items-center justify-between rounded-t-3xl">
          <div className="flex items-center gap-3">
            <Bot className="w-6 h-6" />
            <h3 className="font-bold">ШІ-Асистент</h3>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
          {messages.map(m => (
            <div key={m.id} className={`flex ${m.isBot ? 'justify-start' : 'justify-end'}`}>
              <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${m.isBot ? 'bg-gray-200 text-black' : 'bg-primary-500 text-white'}`}>
                {m.text}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 flex gap-2 border-t border-gray-200">
          <textarea
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            onKeyDown={handleKeyPress}
            className="flex-1 resize-none rounded-xl border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-primary-500"
            rows={1}
            placeholder="Введіть номер питання..."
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
  );
}