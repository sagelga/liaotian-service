import { Context } from 'hono'
import type { R2Bucket } from '@cloudflare/workers-types'

export function getAudioBucket(c: Context): R2Bucket {
  return c.env.AUDIO_BUCKET as R2Bucket
}

export async function uploadAudioLine(
  bucket: R2Bucket,
  lessonId: string,
  lineIndex: number,
  audioData: ArrayBuffer
): Promise<string> {
  const key = `audio/${lessonId}/${lineIndex}.mp3`

  await bucket.put(key, audioData, {
    httpMetadata: {
      contentType: 'audio/mpeg'
    }
  })

  return `https://audio.xxxx.r2.dev/${key}`
}

export async function audioLineExists(
  bucket: R2Bucket,
  lessonId: string
): Promise<boolean> {
  const object = await bucket.head(`audio/${lessonId}/0.mp3`)
  return object !== null
}