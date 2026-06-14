import { motion } from 'motion/react'

const Work = () => {

  const workData=[
    {
      step:'01-Detect',
      head:'AI pattern scan',
      desc:'Identifies clichés, uniform sentence lengths, low burstiness — all signals of machine-generated text.'



    }
,
{
  step:'02-VARY',
  head:'Burstiness injection',
  desc:'Mixes short punchy lines with longer flowing sentences to mimic the natural rhythm of human writing.'
},
{
  step:'03 — SWAP',
  head:'Vocabulary substitution',
  desc:'Replaces AI-favoured words — "utilize", "furthermore", "delve into" — with natural alternatives.'
},
{
  step:'04 — VOICE',
  head:'Contractions & tone',
  desc:'Adds contractions, rhetorical questions, and first-person fragments to make the tone feel alive.'
}
,{
  step:'05 — SCORE',
  head:'Humanness scoring',
  desc:'Measures burstiness index, lexical diversity, contraction density, and cliché absence — 0 to 100%.'
}
  ]
  return (
    <section className='px-4 py-16 sm:py-20' id='how-it-works'>
      <div className='mx-auto flex max-w-6xl flex-col items-center text-center'>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className='inline-flex items-center gap-2 rounded-full border border-green-400/25 bg-green-400/10 px-4 py-2 text-sm font-medium text-green-300'
        >
          <span className='h-2 w-2 rounded-full bg-green-400' />
          How it Works
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className='mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl'
        >
          A simple flow from AI text to human tone
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className='mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base'
        >
          Each step is designed to keep the output natural, fast, and easy to understand.
        </motion.p>

        <div className='mt-12 grid w-full gap-5 sm:grid-cols-2 lg:grid-cols-3'>
          {workData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className='group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 text-left shadow-[0_10px_30px_rgba(0,0,0,0.18)] backdrop-blur-sm'
            >
              <div className='absolute inset-0 bg-linear-to-br from-green-400/0 via-green-400/0 to-green-400/8 opacity-0 transition-opacity duration-300 group-hover:opacity-100' />

              <div className='relative flex h-full flex-col gap-4'>
                <div className='flex items-center gap-3'>
                  <div className='flex h-11 min-w-11 items-center justify-center rounded-2xl border border-green-400/20 bg-green-400/10 px-3 text-xs font-semibold uppercase tracking-[0.2em] text-green-300 transition-transform duration-300 group-hover:scale-105 group-hover:bg-green-400/15'>
                    {item.step}
                  </div>
                  <div className='h-px flex-1 bg-linear-to-r from-green-400/25 via-white/10 to-transparent' />
                </div>

                <div>
                  <h3 className='text-lg font-semibold tracking-tight text-white'>{item.head}</h3>
                  <p className='mt-3 text-sm leading-7 text-gray-400'>{item.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Work
