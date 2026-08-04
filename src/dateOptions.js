export const TELEGRAM_USERNAME = 'RAnikaev'

export const dateOptions = [
  {
    id: 'adventure',
    eyebrow: 'Вариант первый',
    icon: 'mountains',
    title: 'Там, где две горы смотрят на Каму',
    description:
      'Дорога в новое место, небольшой квест, красивый вид, пикник и вечер, который я уже начал готовить.',
    buttonLabel: 'Выбираю приключение',
    telegramMessage:
      'Я согласна 💛 Выбираю приключение туда, где две горы смотрят на Каму',
  },
  {
    id: 'cinema',
    eyebrow: 'Вариант второй',
    icon: 'cinema',
    title: 'Наше маленькое кино',
    description:
      'Мы приготовим что-нибудь вкусное, устроимся с пледом и посмотрим Mamma Mia, а потом отправимся на вечернюю прогулку.',
    buttonLabel: 'Выбираю наш вечер',
    telegramMessage:
      'Я согласна 💛 Выбираю наше маленькое кино и готовку вдвоём',
  },
]

export function buildTelegramUrl(message) {
  return `https://t.me/${TELEGRAM_USERNAME}?text=${encodeURIComponent(message)}`
}
