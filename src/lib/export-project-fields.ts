/** Shared project fields for every export (Excel/PDF). */
export const projectShortId = (id: string | null | undefined): string =>
  id ? id.slice(0, 8).toUpperCase() : '—';

export const editKindLabel = (kind: string | null | undefined): string =>
  kind === 'reedicao' ? 'Reedição' : kind === 'edicao' ? 'Edição' : '—';
