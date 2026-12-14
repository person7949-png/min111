import test from 'node:test';
import assert from 'node:assert/strict';
import { getBearCheerState } from './bearCheerMessages';

test('bear cheer messages adapt to survey progress on Page 1', () => {
  const start = getBearCheerState({
    activePage: 1,
    surveyAnsweredCount: 0,
    surveyTotalCount: 7,
    surveyAnswers: {},
    quizAnsweredCount: 0,
    quizTotalCount: 15,
    quizSubmitted: false
  });
  assert.equal(start.mood, 'cheer');
  assert.ok(start.message.includes('7 ข้อ'));

  const mid = getBearCheerState({
    activePage: 1,
    surveyAnsweredCount: 4,
    surveyTotalCount: 7,
    surveyAnswers: {},
    quizAnsweredCount: 0,
    quizTotalCount: 15,
    quizSubmitted: false
  });
  assert.equal(mid.mood, 'cheer');
  assert.ok(mid.message.includes('3 ข้อ'));

  const done = getBearCheerState({
    activePage: 1,
    surveyAnsweredCount: 7,
    surveyTotalCount: 7,
    surveyAnswers: {},
    quizAnsweredCount: 0,
    quizTotalCount: 15,
    quizSubmitted: false
  });
  assert.equal(done.mood, 'excited');
});

test('bear cheer messages adapt to Page 2 interest and Page 3 quiz results', () => {
  const p2 = getBearCheerState({
    activePage: 2,
    surveyAnsweredCount: 7,
    surveyTotalCount: 7,
    surveyAnswers: { interest: 'coding' },
    quizAnsweredCount: 0,
    quizTotalCount: 15,
    quizSubmitted: false
  });
  assert.equal(p2.mood, 'study');
  assert.ok(p2.message.includes('เขียนโค้ด'));

  const p3Pass = getBearCheerState({
    activePage: 3,
    surveyAnsweredCount: 7,
    surveyTotalCount: 7,
    surveyAnswers: {},
    quizAnsweredCount: 15,
    quizTotalCount: 15,
    quizSubmitted: true,
    quizScore: 13,
    quizPassed: true
  });
  assert.equal(p3Pass.mood, 'celebrate');
  assert.ok(p3Pass.title.includes('13/15'));
});
