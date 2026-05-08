import { Context } from 'hono'
import type { R2Bucket } from '@cloudflare/workers-types'

export function getAudioBucket(c: Context): R2Bucket {
  return c.env.AUDIO_BUCKET as R2Bucket
}

export async function uploadAudio(
  bucket: R2Bucket,
  lessonId: string,
  audioData: ArrayBuffer
): Promise<string> {
  const key = `audio/${lessonId}.mp3`

  await bucket.put(key, audioData, {
    httpMetadata: {
      contentType: 'audio/mpeg'
    }
  })

  return `https://audio.xxxx.r2.dev/${key}`
}

export async function getAudioUrl(
  bucket: R2Bucket,
  lessonId: string
): Promise<string | null> {
  const key = `audio/${lessonId}.mp3`
  const object = await bucket.get(key)

  if (!object) {
    return null
  }

  return `https://audio.xxxx.r2.dev/${key}`
}

export async function audioExists(
  bucket: R2Bucket,
  lessonId: string
): Promise<boolean> {
  const key = `audio/${lessonId}.mp3`
  const object = await bucket.head(key)
  return object !== null
}