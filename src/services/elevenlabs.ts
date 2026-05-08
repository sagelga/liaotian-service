import { config } from '../config'

const VOICE_IDS = {
  A: 'EXAVITQu4vr4xnSDxMaL',  // Female voice - defaults to a natural female voice
  B: 'VR6AewLTigWG4GxBTqbG'   // Male voice - defaults to a natural male voice
}

export interface AudioClip {
  audioData: ArrayBuffer
  duration: number
}

export async function generateAudioClip(
  text: string,
  speaker: 'A' | 'B'
): Promise<AudioClip> {
  const voiceId = VOICE_IDS[speaker]

  const response = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
    {
      method: 'POST',
      headers: {
        'Accept': 'audio/mpeg',
        'Content-Type': 'application/json',
        'xi-api-key': config.elevenlabsApiKey
      },
      body: JSON.stringify({
        text,
        model_id: 'eleven_multilingual_v2',
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.75,
          style: 0.0,
          use_speaker_boost: true
        }
      })
    }
  )

  if (!response.ok) {
    const error = await response.text()
    throw new Error(`ElevenLabs API error: ${response.status} - ${error}`)
  }

  const audioData = await response.arrayBuffer()

  return {
    audioData,
    duration: estimateDuration(text)
  }
}

function estimateDuration(text: string): number {
  const chineseChars = text.length
  const estimatedSeconds = chineseChars / 5
  return Math.max(1, estimatedSeconds)
}

export function stitchAudioClips(clips: AudioClip[]): ArrayBuffer {
  const totalLength = clips.reduce((sum, clip) => sum + clip.audioData.byteLength, 0)
  const result = new Uint8Array(totalLength)

  let offset = 0
  for (const clip of clips) {
    result.set(new Uint8Array(clip.audioData), offset)
    offset += clip.audioData.byteLength
  }

  return result.buffer
}