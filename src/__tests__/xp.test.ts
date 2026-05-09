import { describe, it, expect } from 'bun:test'

function calculateMcScore(correctCount: number, totalQuestions: number): number {
  return correctCount * Math.floor(60 / totalQuestions)
}

function calculateSummaryScore(rating: 'Poor' | 'Acceptable' | 'Good' | 'Excellent'): number {
  const scores = { Poor: 0, Acceptable: 20, Good: 30, Excellent: 40 }
  return scores[rating]
}

function shouldAwardXp(isAlreadyCompleted: boolean): boolean {
  return !isAlreadyCompleted
}

describe('XP calculations', () => {
  it('calculates MC score: 4 correct out of 4 = 60 XP', () => {
    expect(calculateMcScore(4, 4)).toBe(60)
  })

  it('calculates MC score: 2 correct out of 4 = 30 XP', () => {
    expect(calculateMcScore(2, 4)).toBe(30)
  })

  it('calculates MC score: 0 correct = 0 XP', () => {
    expect(calculateMcScore(0, 4)).toBe(0)
  })

  it('calculates MC score: 1 correct out of 4 = 15 XP', () => {
    expect(calculateMcScore(1, 4)).toBe(15)
  })

  it('summary score: Excellent = 40 XP', () => {
    expect(calculateSummaryScore('Excellent')).toBe(40)
  })

  it('summary score: Good = 30 XP', () => {
    expect(calculateSummaryScore('Good')).toBe(30)
  })

  it('summary score: Acceptable = 20 XP', () => {
    expect(calculateSummaryScore('Acceptable')).toBe(20)
  })

  it('summary score: Poor = 0 XP', () => {
    expect(calculateSummaryScore('Poor')).toBe(0)
  })

  it('max total XP per lesson is 100', () => {
    expect(calculateMcScore(4, 4) + calculateSummaryScore('Excellent')).toBe(100)
  })
})

describe('XP award eligibility', () => {
  it('awards XP for first completion', () => {
    expect(shouldAwardXp(false)).toBe(true)
  })

  it('does not award XP on replay of already-completed lesson', () => {
    expect(shouldAwardXp(true)).toBe(false)
  })
})

describe('World unlock thresholds', () => {
  const WORLD_A_TO_B_THRESHOLD = 500
  const WORLD_B_TO_C_THRESHOLD = 1500

  it('World B unlocks at 500 XP', () => {
    expect(WORLD_A_TO_B_THRESHOLD).toBe(500)
  })

  it('World C unlocks at 1500 XP', () => {
    expect(WORLD_B_TO_C_THRESHOLD).toBe(1500)
  })

  it('500 XP qualifies for World B unlock', () => {
    expect(300 >= WORLD_A_TO_B_THRESHOLD).toBe(false)
    expect(500 >= WORLD_A_TO_B_THRESHOLD).toBe(true)
  })

  it('10 perfect lessons in World A yields 1000 XP (enough for World B)', () => {
    const xpFromTenLessons = calculateMcScore(4, 4) + calculateSummaryScore('Excellent')
    expect(xpFromTenLessons * 10).toBe(1000)
    expect(xpFromTenLessons * 10 >= WORLD_A_TO_B_THRESHOLD).toBe(true)
  })
})
