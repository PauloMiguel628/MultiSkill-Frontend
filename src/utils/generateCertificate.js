import jsPDF from 'jspdf';

export const generateCertificate = (user, course, completedAt) => {
  const doc = new jsPDF('landscape');
  
  // Fundo escuro (Tema MultiSkill)
  doc.setFillColor(32, 32, 36); 
  doc.rect(0, 0, 297, 210, 'F');
  
  // Borda externa (Roxo Neon)
  doc.setDrawColor(130, 87, 229); 
  doc.setLineWidth(2);
  doc.rect(10, 10, 277, 190, 'D');

  // Borda interna (Verde Neon)
  doc.setDrawColor(4, 211, 97);
  doc.setLineWidth(0.5);
  doc.rect(14, 14, 269, 182, 'D');

  // Cabeçalho da Plataforma
  doc.setFontSize(28);
  doc.setTextColor(255, 255, 255);
  doc.text('Multi', 135, 40);
  doc.setTextColor(130, 87, 229); // Roxo
  doc.text('Skill', 157, 40);

  // Título
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(36);
  doc.text('Certificado de Conclusão', 148.5, 70, { align: 'center' });
  
  // Texto padrão
  doc.setFontSize(16);
  doc.setTextColor(196, 196, 204);
  doc.text('Certificamos que', 148.5, 95, { align: 'center' });
  
  // Nome do Aluno
  doc.setFontSize(32);
  doc.setTextColor(4, 211, 97); // Verde Neon
  doc.text(user.name, 148.5, 115, { align: 'center' });
  
  // Mais texto
  doc.setFontSize(16);
  doc.setTextColor(196, 196, 204);
  doc.text('concluiu com êxito o curso de formação', 148.5, 135, { align: 'center' });
  
  // Nome do Curso
  doc.setFontSize(24);
  doc.setTextColor(255, 255, 255);
  doc.text(course.title, 148.5, 155, { align: 'center' });
  
  // Informações de Rodapé
  doc.setFontSize(14);
  doc.setTextColor(141, 141, 153);
  doc.text(`Carga Horária: ${Math.floor(course.duration/60)}h`, 148.5, 175, { align: 'center' });
  
  if (completedAt) {
    const date = new Date(completedAt).toLocaleDateString('pt-BR');
    doc.text(`Data de Conclusão: ${date}`, 148.5, 185, { align: 'center' });
  }

  doc.save(`certificado-${course.title.replace(/\\s+/g, '-')}.pdf`);
};
