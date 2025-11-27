interface notificacaoDeAtividades {
  aluno_id: string;
  disciplina: string;
  professor_nome: string;
  dueDate: Date;
  enviarNotificacao: (aluno_id: string, title: string, body: string) => Promise<void>;
}

/**
 * Envia uma notificação ao aluno informando a data limite da atividade.
 */
export async function notificarAtividade(params: notificacaoDeAtividades) {
  const { aluno_id, disciplina, professor_nome, dueDate, enviarNotificacao } = params;

  const formattedDate = dueDate.toLocaleDateString("pt-BR");

  const title = `Atividade de ${disciplina} do professor ${professor_nome}`;

  const body = `Precisa ser entregue até ${formattedDate}`;

  await enviarNotificacao(aluno_id, title, body);
}
