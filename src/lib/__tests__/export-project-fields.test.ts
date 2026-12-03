import { describe, it, expect } from 'vitest';
import { editKindLabel, projectShortId } from '../export-project-fields';

describe('export project fields', () => {
  it('labels edição vs reedição', () => {
    expect(editKindLabel('edicao')).toBe('Edição');
    expect(editKindLabel('reedicao')).toBe('Reedição');
    expect(editKindLabel(null)).toBe('—');
  });
  it('short id is first 8 chars uppercased', () => {
    expect(projectShortId('abcdef12-3456-7890')).toBe('ABCDEF12');
  });
});
