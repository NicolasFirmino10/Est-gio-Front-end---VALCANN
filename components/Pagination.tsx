interface PropriedadesPaginacao {
  paginaAtual: number;
  totalFotos: number;
  fotosPorPagina: number;
  mudarPagina: (pagina: number) => void;
}

export default function Paginacao({
  paginaAtual,
  totalFotos,
  fotosPorPagina,
  mudarPagina
}: PropriedadesPaginacao) {
  const totalPaginas = Math.ceil(totalFotos / fotosPorPagina);

  // Se não tiver fotos suficientes para paginação, não mostrar
  if (totalPaginas <= 1) return null;

  
  const paginaAnterior = paginaAtual > 1;
  const proximaPagina = paginaAtual < totalPaginas;

  return (
    <div className="pagination">
      <button
        onClick={() => mudarPagina(paginaAtual - 1)}
        disabled={!paginaAnterior}
      >
        Anterior
      </button>

      <span>
        Página {paginaAtual} de {totalPaginas}
      </span>

      <button
        onClick={() => mudarPagina(paginaAtual + 1)}
        disabled={!proximaPagina}
      >
        Próxima
      </button>
    </div>
  );
}