import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AI_GLOSSARY,
  AI_SAFETY_CHECKLIST,
  AI_TIMELINE,
  POPULAR_AI_TOOLS,
  SURVEY_QUESTIONS,
  SurveyAnswers
} from '../data/aiKnowledgeData';
import { QUIZ_QUESTIONS } from '../data/quizData';
import {
  buildDynamicLearningPlan,
  gradeQuiz,
  recommendAiTools,
  validateQuizAnswers,
  validateSurveyAnswers
} from './recommendationEngine';

test('survey has exactly 7 questions and validation catches missing answers', () => {
  assert.equal(SURVEY_QUESTIONS.length, 7);

  const partial: SurveyAnswers = {
    interest: 'study',
    device: 'mobile'
  };
  const partialRes = validateSurveyAnswers(partial);
  assert.equal(partialRes.valid, false);
  assert.equal(partialRes.answeredCount, 2);
  assert.equal(partialRes.totalCount, 7);
  assert.equal(partialRes.missingIds.length, 5);

  const complete: SurveyAnswers = {
    interest: 'study',
    device: 'mobile',
    experience: 'beginner',
    goal: 'understand_deeply',
    learningStyle: 'step_by_step',
    concern: 'accuracy',
    budget: 'free_only'
  };
  const completeRes = validateSurveyAnswers(complete);
  assert.equal(completeRes.valid, true);
  assert.equal(completeRes.missingIds.length, 0);
});

test('dynamic matching prioritizes coding desktop tools when coding + desktop selected', () => {
  const codingDesktop: SurveyAnswers = {
    interest: 'coding',
    device: 'desktop',
    experience: 'intermediate',
    goal: 'save_time',
    learningStyle: 'prompt_practice',
    concern: 'difficulty',
    budget: 'freemium'
  };
  const results = recommendAiTools(codingDesktop);
  assert.ok(results.length >= 4);
  const topIds = results.slice(0, 3).map((r) => r.tool.id);
  assert.ok(topIds.includes('github-copilot') || topIds.includes('claude') || topIds.includes('chatgpt'));
  assert.ok(results[0].recommendedPrompt.length > 10);
});

test('dynamic matching prioritizes image design tools and mobile compatibility when image_design + mobile + free_only selected', () => {
  const imageMobileFree: SurveyAnswers = {
    interest: 'image_design',
    device: 'mobile',
    experience: 'beginner',
    goal: 'creativity',
    learningStyle: 'real_examples',
    concern: 'difficulty',
    budget: 'free_only'
  };
  const results = recommendAiTools(imageMobileFree);
  assert.equal(results[0].tool.id, 'canva-ai');
  assert.ok(results[0].matchReasons.some((r) => r.includes('มือถือ') || r.includes('ฟรี') || r.includes('ภาษาไทย')));
});

test('dynamic search filter and learning plan prioritize matching concern in cons list', () => {
  const privacyUser: SurveyAnswers = {
    interest: 'work_docs',
    device: 'both',
    experience: 'regular',
    goal: 'save_time',
    learningStyle: 'step_by_step',
    concern: 'privacy',
    budget: 'freemium'
  };
  const plan = buildDynamicLearningPlan(privacyUser);
  assert.equal(plan.highlightedCons[0].relatedConcern, 'privacy');
  assert.ok(plan.deviceGuide.title.includes('ทั้งมือถือและคอมพิวเตอร์'));

  const filtered = buildDynamicLearningPlan(privacyUser, { searchQuery: 'Perplexity' });
  assert.equal(filtered.recommendedTools.length, 1);
  assert.equal(filtered.recommendedTools[0].tool.id, 'perplexity');
});

test('quiz has exactly 15 questions, validates completeness, and grades accurately', () => {
  assert.equal(QUIZ_QUESTIONS.length, 15);

  const incomplete = validateQuizAnswers({ 1: 1, 2: 2 });
  assert.equal(incomplete.valid, false);
  assert.equal(incomplete.unansweredIds.length, 13);

  const allCorrectAnswers: Record<number, number> = {};
  for (const q of QUIZ_QUESTIONS) {
    allCorrectAnswers[q.id] = q.correctIndex;
  }
  assert.equal(validateQuizAnswers(allCorrectAnswers).valid, true);
  const perfect = gradeQuiz(allCorrectAnswers);
  assert.equal(perfect.score, 15);
  assert.equal(perfect.total, 15);
  assert.equal(perfect.percentage, 100);
  assert.equal(perfect.passed, true);

  const halfWrong: Record<number, number> = { ...allCorrectAnswers };
  for (let i = 1; i <= 8; i++) {
    halfWrong[i] = (QUIZ_QUESTIONS[i - 1].correctIndex + 1) % 4;
  }
  const failResult = gradeQuiz(halfWrong);
  assert.equal(failResult.score, 7);
  assert.equal(failResult.passed, false);
});

test('expanded Page 2 knowledge data includes 10 tools, timeline, glossary, safety rules, and prioritized use cases', () => {
  assert.equal(POPULAR_AI_TOOLS.length, 10);
  assert.equal(AI_TIMELINE.length, 4);
  assert.equal(AI_GLOSSARY.length, 6);
  assert.equal(AI_SAFETY_CHECKLIST.length, 6);

  const codingPlan = buildDynamicLearningPlan({
    interest: 'coding',
    device: 'desktop',
    experience: 'intermediate',
    goal: 'understand_deeply',
    learningStyle: 'real_examples',
    concern: 'accuracy',
    budget: 'free_only'
  });

  assert.equal(codingPlan.prioritizedUseCases.length, 5);
  assert.equal(codingPlan.prioritizedUseCases[0].interest, 'coding');

  const notebookLmSearch = recommendAiTools({}, { searchQuery: 'NotebookLM' });
  assert.equal(notebookLmSearch.length, 1);
  assert.equal(notebookLmSearch[0].tool.id, 'notebooklm');
});

