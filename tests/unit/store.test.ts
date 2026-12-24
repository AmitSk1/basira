import { describe, expect, it } from 'vitest'
import { answerExam, answerPractice, finishExam, fixMistake, getState, initial, parseState, restartExam, toggleWord } from '../../src/store'
import { parseRoute } from '../../src/route'

describe('שמירה מקומית', () => {
  it('מידע פגום אינו מפיל את האתר ואינו מוחק את מה שתקין', () => {
    expect(parseState('{oops')).toEqual(initial)
    expect(parseState(null)).toEqual(initial)
    expect(parseState('[1]')).toEqual(initial)
    const s = parseState(JSON.stringify({ theme: 'neon', size: 99, words: ['a', 3], pos: { x: 'no', y: [2, 5] }, exams: { 49: null, 1: { at: 1, picks: {}, done: false, best: null, attempts: 0 } }, done: { 's1-1': true } }))
    expect(s).toMatchObject({ theme: 'auto', size: 20, words: ['a'], pos: { y: [2, 5] }, done: { 's1-1': true } })
    expect(Object.keys(s.exams)).toEqual(['1'])
  })
  it('טעות נשמרת ונמחקת אחרי תיקון, וציון המבחן הטוב נשמר', () => {
    answerPractice('q', 'a', false); answerPractice('q', 'a', false)
    expect(getState().mistakes).toEqual(['q'])
    answerPractice('q', 'b', true)
    expect(getState().mistakes).toEqual([])
    expect(getState().practice.q).toEqual({ pick: 'b', ok: true, tries: 3 })
    answerExam(1, 'e', 'a', false); finishExam(1, 6); restartExam(1); finishExam(1, 3)
    expect(getState().exams[1]).toMatchObject({ best: 6, attempts: 2, picks: {} })
    fixMistake('e'); toggleWord('w'); toggleWord('w')
    expect(getState()).toMatchObject({ mistakes: [], words: [] })
  })
})

describe('כתובות', () => {
  it('כתובת לא מוכרת חוזרת לבית, ואין סורה רביעית', () => {
    for (const h of ['', '#s2-1', '#s49-7', '#s49-', '#zzz']) expect(parseRoute(h).k).toBe('home')
    expect(parseRoute('#s49-6')).toMatchObject({ k: 'read', page: { k: 'unit', i: 5 } })
    expect(parseRoute('#s48-exam')).toMatchObject({ k: 'read', page: { k: 'exam' } })
  })
})
