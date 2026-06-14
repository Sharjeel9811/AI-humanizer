import { Bot, Circle, Key, Sparkle, Square, Zap } from 'lucide-react'
import { motion } from 'motion/react'

const Features = () => {

  const featuresData=[
    {
      icon:<Sparkle/>,
      title:'4 tone Modes',
      desc:'Balanced, Casual, Formal, and Academic — pick the register that fits your audience'

    },{
      icon:<Circle/>,
      title:'Live AI detection',
      desc:'Instantly shows AI likelihood as you type, before you even hit Humanize.'
    },
    {
      icon:<Square/>,
      title:'4 scoring metrics',
      desc:'Burstiness index, lexical diversity, contraction rate, and overall humanness score with visual bars.'
    },
    {
      icon:<Bot/>,
      title:'Ai-Humanizer Bot',
      desc:'Get real-time feedback and suggestions for making your text sound more human, directly in your writing environment.'
    }
    ,{
      icon:<Zap/>,
      title:'Lightning Fast',
      desc:'Our advanced algorithms analyze and humanize your text in under 3 seconds, so you can get back to writing without missing a beat.'
    }
    ,{
      icon:<Key/>,
      title:'Privacy First',
      desc:'Your text is processed securely with end-to-end encryption. We never store or share your data, ensuring your privacy is always protected.'

    }
  ]
  return (
    <div className='relative mt-12 px-4 py-12' id='features'>
      <div className='mx-auto flex max-w-6xl flex-col items-center text-center'>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className='inline-flex items-center gap-2 rounded-full border border-green-400/25 bg-green-400/10 px-4 py-2 text-sm font-medium text-green-300'
        >
          <Sparkle size={16} className='text-green-400' />
          Features
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className='mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl'
        >
          Everything you need to write naturally
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className='mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base'
        >
          Built to detect, rewrite, and refine text with a more human rhythm while keeping the experience fast and simple.
        </motion.p>




        <div className='mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
          {featuresData.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className='group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 text-left shadow-[0_10px_40px_rgba(0,0,0,0.25)] backdrop-blur-md'
            >
              <div className='absolute inset-0 bg-linear-to-br from-green-400/0 via-green-400/0 to-green-400/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100' />

              <div className='relative flex h-full flex-col gap-4'>
                <div className='flex h-12 w-12 items-center justify-center rounded-2xl border border-green-400/20 bg-green-400/10 text-green-300 transition-transform duration-300 group-hover:scale-110 group-hover:bg-green-400/15'>
                  {feature.icon}
                </div>

                <div>
                  <h3 className='text-lg font-semibold text-white'>{feature.title}</h3>
                  <p className='mt-3 text-sm leading-7 text-gray-400'>{feature.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Features

