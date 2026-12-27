import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef, type CSSProperties } from 'react'

type AnimatedTextProps = {
  text: string
  className?: string
  style?: CSSProperties
}

function Character({
  char,
  progress,
  range,
}: {
  char: string
  progress: MotionValue<number>
  range: [number, number]
}) {
  const opacity = useTransform(progress, range, [0.2, 1])
  const display = char === ' ' ? '\u00A0' : char

  return (
    <span className="relative inline-block">
      <span className="invisible">{display}</span>
      <motion.span className="absolute left-0 top-0" style={{ opacity }}>
        {display}
      </motion.span>
    </span>
  )
}

export default function AnimatedText({ text, className, style }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  })

  const characters = text.split('')
  const words = text.split(' ')
  let charIndex = 0

  return (
    <p ref={ref} className={className} style={style}>
      {words.map((word, wordIndex) => {
        const letters = word.split('').map((char) => {
          const index = charIndex
          charIndex += 1
          const start = index / characters.length
          const end = start + 1 / characters.length
          return (
            <Character
              key={`${char}-${index}`}
              char={char}
              progress={scrollYProgress}
              range={[start, end]}
            />
          )
        })

        let space = null
        if (wordIndex < words.length - 1) {
          const index = charIndex
          charIndex += 1
          const start = index / characters.length
          const end = start + 1 / characters.length
          space = (
            <Character
              key={`space-${index}`}
              char=" "
              progress={scrollYProgress}
              range={[start, end]}
            />
          )
        }

        return (
          <span key={`word-${wordIndex}`}>
            <span className="inline-block whitespace-nowrap">{letters}</span>
            {space}
          </span>
        )
      })}
    </p>
  )
}
