import { useEffect, useMemo, useRef, useState } from 'react'
import confetti from 'canvas-confetti'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react'
import { buildTelegramUrl, dateOptions } from './dateOptions.js'

const sceneTransition = { duration: 0.55, ease: [0.22, 1, 0.36, 1] }

function HeartIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21s-7.5-4.6-9.5-9.2C.8 7.9 3 4.5 6.6 4.2c2-.2 3.9.8 5.4 2.7 1.5-1.9 3.4-2.9 5.4-2.7 3.6.3 5.8 3.7 4.1 7.6C19.5 16.4 12 21 12 21Z" />
    </svg>
  )
}

function MountainIcon() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M6 50 24 19l9 15 7-11 18 27H6Z" />
      <path d="m18 29 6-10 6 10-5-2-7 2Zm17 9 5-15 6 10-5-2-6 7Z" />
      <path d="M7 53h50" />
    </svg>
  )
}

function CinemaIcon() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="8" y="17" width="48" height="34" rx="7" />
      <path d="M8 27h48M19 17l7 10m8-10 7 10M12 17l7 10m29-10 7 10" />
      <path d="m29 34 10 6-10 6V34Z" />
    </svg>
  )
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m21.2 4.2-3 14.1c-.2 1-1 1.2-1.8.8l-4.6-3.4-2.2 2.1c-.2.3-.5.5-.9.5l.3-4.7 8.6-7.8c.4-.3-.1-.5-.6-.2L6.4 12.3 1.8 10.8c-1-.3-1-1 .2-1.5l17.9-6.9c.8-.3 1.6.2 1.3 1.8Z" />
    </svg>
  )
}

function AmbientBackground({ brighter }) {
  const stars = useMemo(
    () =>
      Array.from({ length: 24 }, (_, index) => ({
        left: `${(index * 37 + 11) % 100}%`,
        top: `${(index * 53 + 7) % 100}%`,
        delay: `${(index % 8) * -0.6}s`,
        size: `${2 + (index % 3)}px`,
      })),
    [],
  )

  return (
    <div className={`ambient ${brighter ? 'ambient--bright' : ''}`} aria-hidden="true">
      <div className="orb orb--sun" />
      <div className="orb orb--rose" />
      <div className="orb orb--violet" />
      <div className="horizon" />
      <div className="stars">
        {stars.map((star, index) => (
          <i
            key={index}
            style={{
              '--left': star.left,
              '--top': star.top,
              '--delay': star.delay,
              '--size': star.size,
            }}
          />
        ))}
      </div>
      <div className="grain" />
    </div>
  )
}

function AvatarStory({ reduceMotion }) {
  return (
    <div className="avatar-story" aria-label="Таня и Роман">
      <motion.div
        className="avatar-wrap avatar-wrap--left"
        initial={reduceMotion ? false : { opacity: 0, x: -70, rotate: -8 }}
        animate={{ opacity: 1, x: 0, rotate: -3 }}
        transition={{ ...sceneTransition, delay: 0.1 }}
      >
        <img src={`${import.meta.env.BASE_URL}assets/tanya.webp`} alt="Таня" />
        <span>Таня</span>
      </motion.div>

      <svg className="connection" viewBox="0 0 180 70" aria-hidden="true">
        <motion.path
          d="M8 39C49 2 130 73 172 28"
          initial={reduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.25, delay: 0.45, ease: 'easeInOut' }}
        />
      </svg>

      <motion.div
        className="connection-heart"
        initial={reduceMotion ? false : { opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 240, damping: 14, delay: 1.1 }}
      >
        <HeartIcon />
      </motion.div>

      <motion.div
        className="avatar-wrap avatar-wrap--right"
        initial={reduceMotion ? false : { opacity: 0, x: 70, rotate: 8 }}
        animate={{ opacity: 1, x: 0, rotate: 3 }}
        transition={{ ...sceneTransition, delay: 0.22 }}
      >
        <img src={`${import.meta.env.BASE_URL}assets/roman.webp`} alt="Роман" />
        <span>Роман</span>
      </motion.div>
    </div>
  )
}

function IntroScene({ onOpen, reduceMotion }) {
  const words = 'Таня, у меня к тебе один важный вопрос…'.split(' ')

  return (
    <motion.section
      className="scene scene--intro"
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduceMotion ? undefined : { opacity: 0, y: -25 }}
      transition={sceneTransition}
    >
      <AvatarStory reduceMotion={reduceMotion} />

      <h1 className="intro-title">
        {words.map((word, index) => (
          <motion.span
            key={`${word}-${index}`}
            className="intro-word"
            initial={reduceMotion ? false : { opacity: 0, y: 18, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.45, delay: 0.85 + index * 0.09 }}
          >
            {word}
          </motion.span>
        ))}
      </h1>

      <motion.p
        className="intro-subtitle"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.65 }}
      >
        Одно маленькое приглашение для самого важного человека
      </motion.p>

      <motion.button
        type="button"
        className="primary-button primary-button--pulse"
        onClick={onOpen}
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={reduceMotion ? undefined : { scale: 1.035 }}
        whileTap={{ scale: 0.97 }}
        transition={{ delay: 1.8, type: 'spring', stiffness: 220, damping: 18 }}
      >
        <HeartIcon />
        Открыть приглашение
      </motion.button>
    </motion.section>
  )
}

function InvitationScene({ onContinue, reduceMotion }) {
  return (
    <motion.section
      className="scene scene--invitation"
      initial={reduceMotion ? false : { opacity: 0, scale: 0.92, rotateX: -12 }}
      animate={{ opacity: 1, scale: 1, rotateX: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, scale: 1.04 }}
      transition={sceneTransition}
    >
      <motion.div
        className="letter-card glass-card"
        initial={reduceMotion ? false : { clipPath: 'inset(49% 0 49% 0 round 30px)' }}
        animate={{ clipPath: 'inset(0% 0 0% 0 round 30px)' }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="letter-seal"><HeartIcon /></div>
        <p className="eyebrow">Нашей истории — два года</p>
        <h1>Два года рядом с тобой — мой любимый маршрут</h1>
        <p className="invitation-question">
          Пойдёшь со мной на особенное свидание <strong>9 августа?</strong>
        </p>

        <div className="date-chip">
          <span>09</span>
          <i />
          <span>08</span>
          <small>после 14:00</small>
        </div>

        <motion.button
          type="button"
          className="primary-button"
          onClick={onContinue}
          whileHover={reduceMotion ? undefined : { scale: 1.035 }}
          whileTap={{ scale: 0.97 }}
        >
          Посмотреть варианты
          <span aria-hidden="true">→</span>
        </motion.button>
      </motion.div>
    </motion.section>
  )
}

function DateCard({ option, index, onSelect, reduceMotion }) {
  const rotateXValue = useMotionValue(0)
  const rotateYValue = useMotionValue(0)
  const rotateX = useSpring(rotateXValue, { stiffness: 240, damping: 22 })
  const rotateY = useSpring(rotateYValue, { stiffness: 240, damping: 22 })

  function handlePointerMove(event) {
    if (reduceMotion || event.pointerType === 'touch') return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    rotateXValue.set(y * -8)
    rotateYValue.set(x * 8)
  }

  function resetTilt() {
    rotateXValue.set(0)
    rotateYValue.set(0)
  }

  return (
    <motion.article
      className={`date-card date-card--${option.id}`}
      initial={reduceMotion ? false : { opacity: 0, y: 58, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduceMotion ? undefined : { opacity: 0, y: 30 }}
      transition={{ ...sceneTransition, delay: index * 0.16 }}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      <div className="date-card__glow" />
      <div className="date-card__icon">
        {option.icon === 'mountains' ? <MountainIcon /> : <CinemaIcon />}
      </div>
      <p className="eyebrow">{option.eyebrow}</p>
      <h2>{option.title}</h2>
      <p>{option.description}</p>
      <motion.button
        type="button"
        className="option-button"
        onClick={() => onSelect(option)}
        whileTap={{ scale: 0.97 }}
      >
        {option.buttonLabel}
        <span aria-hidden="true">→</span>
      </motion.button>
    </motion.article>
  )
}

function ChoicesScene({ onSelect, reduceMotion }) {
  return (
    <motion.section
      className="scene scene--choices"
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduceMotion ? undefined : { opacity: 0 }}
      transition={sceneTransition}
    >
      <div className="choices-heading">
        <p className="eyebrow">Выбери настроение</p>
        <h1>Какой будет наша следующая история?</h1>
        <p>Я сохраню детали в секрете, а ты выбери то, к чему сейчас тянется сердце.</p>
      </div>

      <div className="date-grid">
        {dateOptions.map((option, index) => (
          <DateCard
            key={option.id}
            option={option}
            index={index}
            onSelect={onSelect}
            reduceMotion={reduceMotion}
          />
        ))}
      </div>
    </motion.section>
  )
}

function ConfirmationScene({ option, onChange, reduceMotion }) {
  const confettiPlayed = useRef(false)

  useEffect(() => {
    if (reduceMotion || confettiPlayed.current) return
    confettiPlayed.current = true

    const common = {
      particleCount: 60,
      spread: 72,
      startVelocity: 34,
      colors: ['#ffd08a', '#ff8da1', '#b766a8', '#fff2da'],
      disableForReducedMotion: true,
      zIndex: 30,
    }

    confetti({ ...common, angle: 62, origin: { x: 0, y: 0.74 } })
    confetti({ ...common, angle: 118, origin: { x: 1, y: 0.74 } })
  }, [reduceMotion])

  const telegramUrl = buildTelegramUrl(option.telegramMessage)

  return (
    <motion.section
      className="scene scene--confirmation"
      initial={reduceMotion ? false : { opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={reduceMotion ? undefined : { opacity: 0, scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 150, damping: 18 }}
    >
      <div className="confirmation-card glass-card">
        <motion.div
          className="big-heart"
          initial={reduceMotion ? false : { scale: 0, rotate: -18 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 210, damping: 13, delay: 0.15 }}
        >
          <HeartIcon />
        </motion.div>

        <p className="eyebrow">Свидание выбрано</p>
        <h1>Таня, выбор сделан <span aria-hidden="true">💛</span></h1>
        <div className="selected-date">
          <span>{option.eyebrow}</span>
          <strong>{option.title}</strong>
        </div>
        <p className="confirmation-copy">
          9 августа после 14:00.<br />Остальное я подготовлю.
        </p>
        <p className="signature">Твой Роман</p>

        <div className="confirmation-actions">
          <motion.a
            className="primary-button telegram-button"
            href={telegramUrl}
            target="_blank"
            rel="noreferrer"
            whileHover={reduceMotion ? undefined : { scale: 1.035 }}
            whileTap={{ scale: 0.97 }}
          >
            <TelegramIcon />
            Отправить Роману
          </motion.a>
          <button type="button" className="text-button" onClick={onChange}>
            Изменить выбор
          </button>
        </div>
      </div>
    </motion.section>
  )
}

function MusicPlayer({ scene }) {
  const [expanded, setExpanded] = useState(true)

  useEffect(() => {
    if (scene !== 'invitation') setExpanded(false)
  }, [scene])

  return (
    <motion.aside
      className={`music-dock ${expanded ? 'music-dock--expanded' : ''}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35 }}
      aria-label="Наша песня: Our Last Summer — ABBA"
    >
      <button
        type="button"
        className="music-dock__toggle"
        onClick={() => setExpanded((value) => !value)}
        aria-expanded={expanded}
      >
        <span className="music-note" aria-hidden="true">♪</span>
        <span>
          <strong>Our Last Summer</strong>
          <small>ABBA · нажми ▶, если музыка не началась</small>
        </span>
        <i aria-hidden="true">{expanded ? '−' : '+'}</i>
      </button>
      <div className="music-frame" aria-hidden={!expanded}>
        <iframe
          src="https://open.spotify.com/embed/track/6hHXft1nFyvfVv6UoRToPZ?utm_source=generator&theme=0"
          title="ABBA — Our Last Summer"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </motion.aside>
  )
}

export default function App() {
  const [scene, setScene] = useState('intro')
  const [selectedOption, setSelectedOption] = useState(null)
  const [musicStarted, setMusicStarted] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }, [scene, reduceMotion])

  function openInvitation() {
    setMusicStarted(true)
    setScene('invitation')
  }

  function chooseOption(option) {
    setSelectedOption(option)
    setScene('confirmation')
  }

  return (
    <main className="app-shell">
      <AmbientBackground brighter={scene !== 'intro'} />

      <div className="top-mark" aria-hidden="true">
        <HeartIcon />
        <span>2 года вместе</span>
      </div>

      <AnimatePresence mode="wait">
        {scene === 'intro' && (
          <IntroScene key="intro" onOpen={openInvitation} reduceMotion={reduceMotion} />
        )}
        {scene === 'invitation' && (
          <InvitationScene
            key="invitation"
            onContinue={() => setScene('choices')}
            reduceMotion={reduceMotion}
          />
        )}
        {scene === 'choices' && (
          <ChoicesScene key="choices" onSelect={chooseOption} reduceMotion={reduceMotion} />
        )}
        {scene === 'confirmation' && selectedOption && (
          <ConfirmationScene
            key={`confirmation-${selectedOption.id}`}
            option={selectedOption}
            onChange={() => setScene('choices')}
            reduceMotion={reduceMotion}
          />
        )}
      </AnimatePresence>

      {musicStarted && <MusicPlayer scene={scene} />}

      <footer>Сделано Романом для Тани · 09.08.2026</footer>
    </main>
  )
}
