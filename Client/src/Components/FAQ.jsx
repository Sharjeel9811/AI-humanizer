import { ChevronDown } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'

const faqItems = [
  {
    question: 'How does the AI humanizer work?',
    answer:
      'It analyzes sentence rhythm, word choice, and repetition patterns, then rewrites the text so it sounds more natural and varied.',
  },
  {
    question: 'Can I use it for academic or professional writing?',
    answer:
      'Yes. You can adjust tone modes to fit different contexts, from casual content to more formal writing styles.',
  },
  {
    question: 'Does it keep my text private?',
    answer:
      'Yes. Your text is handled securely, and the interface is designed with privacy-first processing in mind.',
  },
  {
    question: 'How fast are the results?',
    answer:
      'Most rewrites and scores are generated in just a few seconds, so you can keep working without slowing down.',
  },
  {
    question: 'What is included in the free plan?',
    answer:
      'The free plan gives you a simple way to try the core workflow, including basic detection and limited rewrite runs.',
  },
]

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className='px-4 py-16 sm:py-20' id='faq'>
      <div className='mx-auto max-w-3xl text-center'>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className='mx-auto inline-flex items-center gap-2 rounded-full border border-green-400/25 bg-green-400/10 px-4 py-2 text-sm font-medium text-green-300'
        >
          <span className='h-2 w-2 rounded-full bg-green-400' />
          FAQ
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className='mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl'
        >
          Questions people ask before they try it
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className='mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base'
        >
          A short answers section keeps the flow clear and gives users quick confidence before they sign up or check pricing.
        </motion.p>

        <div className='mx-auto mt-12 space-y-4 text-left'>
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index

            return (
              <motion.div
                key={item.question}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className={`overflow-hidden rounded-3xl border backdrop-blur-md transition-all duration-300 ${
                  isOpen
                    ? 'border-green-400/30 bg-white/7 shadow-[0_16px_50px_rgba(0,0,0,0.2)]'
                    : 'border-white/10 bg-white/5 shadow-[0_10px_30px_rgba(0,0,0,0.16)]'
                }`}
              >
                <button
                  type='button'
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className='flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6'
                >
                  <span className='text-base font-semibold text-white sm:text-lg'>{item.question}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className='flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-green-300'
                  >
                    <ChevronDown size={18} />
                  </motion.span>
                </button>

                <motion.div
                  initial={false}
                  animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.28 }}
                  className='overflow-hidden'
                >
                  <div className='px-5 pb-5 text-sm leading-7 text-gray-400 sm:px-6'>
                    {item.answer}
                  </div>
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FAQ
