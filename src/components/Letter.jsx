import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Letter.css'

// 2026-12-24 18:00 China Standard Time (UTC+8).
const LETTER_UNLOCK_TIMESTAMP = Date.UTC(2026, 11, 24, 10, 0, 0)

const quizQuestions = [
  {
    question: 'zecca 把上次圣诞节 ccen 送的圣诞树放在哪里了？',
    options: ['箱子里', '桌面上', '柜子上', '在学校'],
    answer: '桌面上',
  },
  {
    question: 'zecca 最喜欢捏 ccen 哪里？',
    answer: '脸',
    placeholder: '写下你的答案',
  },
  {
    question: '此时此刻 zecca 在干什么？',
    options: ['玩游戏', '在想你', '在发呆', '在学习'],
    answer: '在想你',
  },
  {
    question: '觉得 zecca 的颜值怎么样？',
    options: ['有点帅', '非常帅', '特别帅', '超级无敌帅'],
    answer: '特别帅',
  },
  {
    question: '上一次圣诞节的时候，zecca 在哪里？',
    answer: '学校',
    placeholder: '在这里写下你的答案',
  },
]

const Letter = () => {
  const [stage, setStage] = useState('closed')
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answer, setAnswer] = useState('')
  const [error, setError] = useState('')

  const handleEnvelopeClick = () => {
    if (stage === 'quiz' || stage === 'locked') {
      setStage('closed')
      return
    }

    if (Date.now() < LETTER_UNLOCK_TIMESTAMP) {
      setStage('locked')
      return
    }

    setQuestionIndex(0)
    setAnswer('')
    setError('')
    setStage('quiz')
  }

  const currentQuestion = quizQuestions[questionIndex]

  const checkAnswer = (event) => {
    event.preventDefault()

    const correctAnswer = currentQuestion.answer.trim()
    const submittedAnswer = answer.trim()

    if (submittedAnswer !== correctAnswer) {
      setError('答案好像不太对哦，再想想我们的回忆？')
      return
    }

    setError('')
    setAnswer('')

    if (questionIndex < quizQuestions.length - 1) {
      setQuestionIndex(index => index + 1)
    } else {
      setStage('open')
    }
  }

  const closeLetter = () => {
    setStage('closed')
    setQuestionIndex(0)
    setAnswer('')
    setError('')
  }

  const isTimeLocked = Date.now() < LETTER_UNLOCK_TIMESTAMP

  return (
    <div className="letter-widget">
      <motion.button
        type="button"
        className="letter-envelope"
        onClick={handleEnvelopeClick}
        whileHover={{ y: -4, scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        aria-label="给 ccen 的圣诞信，点击开始回忆问答"
      >
        <span className="envelope-icon-wrap">
          <span className="envelope-icon">💌</span>
          {isTimeLocked && <span className="envelope-lock">🔒</span>}
        </span>
        <span className="envelope-label">给 ccen 的一封信</span>
        <span className="envelope-hint">{isTimeLocked ? '平安夜 18:00 才可以打开哦' : '点击开启圣诞回忆小问答'}</span>
      </motion.button>

      <AnimatePresence>
        {stage === 'locked' && (
          <motion.div className="letter-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="letter-card locked-card" initial={{ y: 24, scale: 0.96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 18, scale: 0.97 }}>
              <button className="letter-close" onClick={closeLetter} aria-label="关闭">×</button>
              <div className="letter-kicker">圣诞惊喜暂未开启</div>
              <div className="locked-icon">🔒</div>
              <h2>不可以着急哦先期待一下吧</h2>
              <p className="locked-message">平安夜才可以打开呢</p>
              <div className="locked-divider">✦</div>
              <p className="locked-footnote">这封信将在 2026 年 12 月 24 日 18:00平安夜解锁。<br />到时再来开启这份小小的心意吧（差点消失的信）。</p>
              <button className="letter-submit locked-confirm" onClick={closeLetter}>我会准时回来的！</button>
            </motion.div>
          </motion.div>
        )}

        {stage === 'quiz' && (
          <motion.div className="letter-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="letter-card quiz-card" initial={{ y: 24, scale: 0.96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 18, scale: 0.97 }}>
              <button className="letter-close" onClick={closeLetter} aria-label="关闭">×</button>
              <div className="letter-kicker">圣诞回忆小问答 · {questionIndex + 1}/{quizQuestions.length}</div>
              <div className="quiz-icon">🎄</div>
              <h2>答对所有问题，拆开这封信</h2>
              <p className="quiz-question">{currentQuestion.question}</p>
              <form onSubmit={checkAnswer}>
                {currentQuestion.options ? (
                  <div className="quiz-options" role="group" aria-label="选择答案">
                    {currentQuestion.options.map((option, index) => (
                      <button
                        key={option}
                        type="button"
                        className={`quiz-option ${answer === option ? 'selected' : ''}`}
                        onClick={() => { setAnswer(option); setError('') }}
                        aria-pressed={answer === option}
                      >
                        <span className="quiz-option-letter">{String.fromCharCode(65 + index)}</span>
                        <span>{option}</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <input
                    value={answer}
                    onChange={(event) => { setAnswer(event.target.value); setError('') }}
                    placeholder={currentQuestion.placeholder}
                    aria-label="问题答案"
                    autoComplete="off"
                  />
                )}
                {error && <p className="quiz-error" role="alert">{error}</p>}
                <button className="letter-submit" type="submit" disabled={!answer.trim()}>确认答案</button>
              </form>
              <p className="quiz-footnote">答对了，才能拆开这封信哦 ♡</p>
            </motion.div>
          </motion.div>
        )}

        {stage === 'open' && (
          <motion.div className="letter-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.article className="letter-card opened-letter" initial={{ y: 28, scale: 0.96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 18, scale: 0.97 }}>
              <button className="letter-close" onClick={closeLetter} aria-label="关闭">×</button>
              <div className="letter-kicker">一封写给 ccen 的圣诞信</div>
              <div className="letter-top-icon">🎄 ✨ 💌</div>
              <h2>写给可爱漂亮的 ccen</h2>
              <div className="letter-body">
                <p>眨眼间一年又过去了呀，又回到了我们开始有交流的时候，哈哈，哎呀真好呀，马上就要跨年了呢。这不是你最想和我做的吗？</p>
                <p>过去的这一年里发生的事情，最印象深刻的时刻似乎都和你在一起呢。你也成为了我生活中不可缺失的部分。即使我们有过争吵、分歧或者是小的问题，这些东西很正常呀，应该没有人可以没有一点问题吧，哈哈。不过好在我们都度过了，确实很不容易呢。我想经历过这些，我们应该都会更加的珍惜彼此吧。</p>
                <p>上周你突然问我是不是没那么喜欢你了。喂！！开什么玩笑！！根本没有的事呀呀！！！所以我希望的是在下一年更加的爱你呀。我特别特别喜欢你呀，宝贝，希望我可以一直在你身边呀，那该是多么好的事情。</p>
                <p>马上就要考试了，考完试我们的空闲时间真的超级多呢。我们可以做好多好多事情。上次的石膏娃娃还没画成呢！虽然不知道考试的结果会怎么样，但是我当然很想很想追上你的分数，这样我们才有概率能在一起呀。但是我目前的语文水平感觉要废废了，哈哈！</p>
                <p>但不过我们有半年多时间在一起呢，我们可以抓紧做一些事情，留下属于我们之间的回忆，巩固一下我们的感情嘛，哈哈。无论最终结果如何，希望我们都不要抛弃对方，希望我们可以一起面对困难、克服困难，希望我们可以一直走下去，希望我们可以一直深爱着对方。</p>
                <p className="letter-signoff">我爱你呀，我的宝贝！！！<br />圣诞快乐！！ ❤️<br />2026年12月11日</p>
              </div>
              <div className="letter-bottom">愿每一个冬天，都有我们一起创造的回忆。</div>
              <button className="letter-submit letter-back" onClick={closeLetter}>把信收好</button>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Letter
