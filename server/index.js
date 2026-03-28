import express from 'express'
import cors from 'cors'
import multer from 'multer'
import { GoogleGenerativeAI } from '@google/generative-ai'

const app = express()
const PORT = process.env.PORT || 3001
const upload = multer({ storage: multer.memoryStorage() })

app.use(cors())
app.use(express.json())

const CRY_TYPES = ['Hunger', 'Pain', 'Discomfort', 'Sleepy']

function simulateClassification() {
  const randomIndex = Math.floor(Math.random() * CRY_TYPES.length)
  const confidence = Math.floor(Math.random() * 25) + 75
  return {
    cryType: CRY_TYPES[randomIndex],
    confidence,
  }
}

function getDefaultAdvice(cryType) {
  const advice = {
    Hunger: {
      english: "Your baby may be hungry. Try breastfeeding or offering formula/food appropriate for their age. Look for hunger cues like sucking on hands or turning head towards your chest.",
      kinyarwanda: "Umwana wawe ashobora kuba afite inzara. Gerageza kumuonsa cyangwa kumuha ibiryo bikwiye imyaka ye. Reba ibimenyetso by'inzara nk'ukunyonya intoki cyangwa guhindukira ku gituza cyawe.",
    },
    Pain: {
      english: "Your baby might be in pain. Check for any visible discomfort, fever, or signs of illness. Hold them gently and try soothing techniques. If pain persists, consult a healthcare provider.",
      kinyarwanda: "Umwana wawe ashobora kuba arababara. Reba niba hari ibibazo bigaragara, umuriro, cyangwa ibimenyetso by'uburwayi. Mumufate neza kandi ugerageze kumutururiza. Niba ububabare bukomeje, sura muganga.",
    },
    Discomfort: {
      english: "Your baby may be uncomfortable. Check their diaper, clothing, or room temperature. Ensure they are not too hot or cold. A gentle massage or change of position might help.",
      kinyarwanda: "Umwana wawe ashobora kuba adashimishijwe. Reba impuzu ze, icyangombwa, cyangwa ubushyuhe bw'icyumba. Menya neza ko atari ashyushye cyane cyangwa akonje. Kumusiga amavuta cyangwa guhindura uko ameze bishobora gufasha.",
    },
    Sleepy: {
      english: "Your baby appears tired and ready for sleep. Create a calm, quiet environment. Try gentle rocking, singing a lullaby, or dimming the lights to help them settle down.",
      kinyarwanda: "Umwana wawe asa n'uwananiwe kandi witeguye kuryama. Kora aho hantu hatuje. Gerageza kumuzunguza buhoro, kumuririmbira, cyangwa gucisha umucyo kugira ngo amutururize.",
    },
  }

  return advice[cryType] || {
    english: "Please check on your baby and ensure they are comfortable. If you're concerned, consult a healthcare provider.",
    kinyarwanda: "Nyamuneka reba umwana wawe kandi wemeze ko yishimye. Niba uhangayitse, sura muganga.",
  }
}

async function generateAdvice(cryType) {
  const apiKey = process.env.GEMINI_API_KEY

  if (!apiKey) {
    return getDefaultAdvice(cryType)
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey)
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

    const prompt = `A baby is crying due to ${cryType.toLowerCase()}. Give simple, culturally relevant advice for a parent in Rwanda.

Provide your response in this exact JSON format:
{
  "english": "Your advice in English here (2-3 sentences, practical and reassuring)",
  "kinyarwanda": "Your advice in Kinyarwanda here (2-3 sentences, practical and reassuring)"
}

Keep the advice simple, actionable, and appropriate for parents who may have limited resources. Focus on traditional and practical solutions common in Rwandan culture.`

    const result = await model.generateContent(prompt)
    const response = result.response
    const text = response.text()

    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0])
      return {
        english: parsed.english || getDefaultAdvice(cryType).english,
        kinyarwanda: parsed.kinyarwanda || getDefaultAdvice(cryType).kinyarwanda,
      }
    }

    return getDefaultAdvice(cryType)
  } catch (error) {
    console.error('Error generating advice:', error)
    return getDefaultAdvice(cryType)
  }
}

app.post('/api/analyze', upload.single('audio'), async (req, res) => {
  try {
    const classification = simulateClassification()
    const advice = await generateAdvice(classification.cryType)

    const result = {
      cryType: classification.cryType,
      confidence: classification.confidence,
      adviceEnglish: advice.english,
      adviceKinyarwanda: advice.kinyarwanda,
    }

    res.json(result)
  } catch (error) {
    console.error('Analysis error:', error)
    res.status(500).json({ error: 'Analysis failed' })
  }
})

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.listen(PORT, () => {
  console.log(`🍼 Baby Cry API server running on http://localhost:${PORT}`)
})
