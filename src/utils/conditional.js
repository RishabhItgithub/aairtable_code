export function evaluateCondition(condition, answersSoFar) {
  const { questionKey, operator, value } = condition;
  const actual = answersSoFar ? answersSoFar[questionKey] : undefined;

  switch(operator) {
    case 'equals':
      return actual === value;
    case 'notEquals':
      return actual !== value;
    case 'contains':
      if (actual == null) return false;
      if (Array.isArray(actual)) return actual.includes(value);
      if (typeof actual === 'string') return actual.includes(String(value));
      return false;
    default:
      return false;
  }
}

export function shouldShowQuestion(rules, answersSoFar) {
  if (!rules) return true;
  const { logic = 'AND', conditions = [] } = rules;
  if (!conditions.length) return true;

  const results = conditions.map(cond => {
    try {
      return evaluateCondition(cond, answersSoFar);
    } catch (e) {
      return false;
    }
  });

  if (logic === 'AND') return results.every(Boolean);
  return results.some(Boolean);
}
