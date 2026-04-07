export const CATEGORY_CLASS = {
  work:     'tag-work',
  personal: 'tag-personal',
  health:   'tag-health',
  study:    'tag-study',
}

export const CATEGORY_LABEL = {
  work:     'Trabalho',
  personal: 'Pessoal',
  health:   'Saúde',
  study:    'Estudo',
}

export const PRIORITY_CLASS = {
  high:   'p-high',
  medium: 'p-medium',
  low:    'p-low',
}

export const HORIZON_CLASS = {
  short:  'horizon-short',
  medium: 'horizon-medium',
  long:   'horizon-long',
}

export const HORIZON_LABEL = {
  short:  'Curto prazo',
  medium: 'Médio prazo',
  long:   'Longo prazo',
}

export const DAYS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']

export const ROUTINE = [
  { time: '06:00', events: [{ name: 'Acordar + revisão',    sub: '15min — metas e top 3',    color: '' }] },
  { time: '06:15', events: [{ name: 'Treino',               sub: '60min — musculação',       color: 'coral' }] },
  { time: '07:30', events: [{ name: 'Café + leitura',       sub: '30min — livro técnico',    color: 'sky' }] },
  { time: '08:00', events: [{ name: 'Deep Work Bloco 1',    sub: '90min — dev focado',       color: '' }] },
  { time: '09:30', events: [{ name: 'Pausa + e-mails',      sub: '15min — standup',          color: 'amber' }] },
  { time: '09:45', events: [{ name: 'Deep Work Bloco 2',    sub: '90min — código/estudo',    color: '' }] },
  { time: '12:00', events: [{ name: 'Almoço + descanso',    sub: '60min — sem telas',        color: 'sky' }] },
  { time: '13:00', events: [{ name: 'Tarefas operacionais', sub: 'Reuniões, PRs',            color: 'coral' }] },
  { time: '15:00', events: [{ name: 'Projeto pessoal',      sub: 'Side projects',            color: 'violet' }] },
  { time: '18:00', events: [{ name: 'Encerramento',         sub: 'Review + planejamento',    color: 'amber' }] },
]
