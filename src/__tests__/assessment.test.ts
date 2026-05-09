import { describe, it, expect } from 'bun:test'

// Test the world assignment logic based on weighted average
function assignWorld(weightedAvg: number): 'A' | 'B' | 'C' {
  if (weightedAvg <= 2.5) return 'A'
  if (weightedAvg <= 4.0) return 'B'
  return 'C'
}

describe('World assignment', () => {
  it('assigns World A for avg 1.0', () => {
    expect(assignWorld(1.0)).toBe('A')
  })

  it('assigns World A for avg 2.5 (boundary)', () => {
    expect(assignWorld(2.5)).toBe('A')
  })

  it('assigns World B for avg 2.6 (boundary)', () => {
    expect(assignWorld(2.6)).toBe('B')
  })

  it('assigns World B for avg 4.0 (boundary)', () => {
    expect(assignWorld(4.0)).toBe('B')
  })

  it('assigns World C for avg 4.1 (boundary)', () => {
    expect(assignWorld(4.1)).toBe('C')
  })

  it('assigns World C for avg 6.0 (max difficulty)', () => {
    expect(assignWorld(6.0)).toBe('C')
  })
})

// Test adaptive difficulty adjustment
function adjustDifficulty(current: number, correct: boolean): number {
  if (correct) return Math.min(current + 1, 6)
  return Math.max(current - 1, 1)
}

describe('Adaptive difficulty adjustment', () => {
  it('increases difficulty on correct answer', () => {
    expect(adjustDifficulty(3, true)).toBe(4)
  })

  it('decreases difficulty on wrong answer', () => {
    expect(adjustDifficulty(3, false)).toBe(2)
  })

  it('caps difficulty at 6 when correct at max', () => {
    expect(adjustDifficulty(6, true)).toBe(6)
  })

  it('floors difficulty at 1 when wrong at min', () => {
    expect(adjustDifficulty(1, false)).toBe(1)
  })
})
