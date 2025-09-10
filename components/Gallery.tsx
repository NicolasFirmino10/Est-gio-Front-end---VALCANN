import { Foto } from '@/types';
import CartaoFoto from './PhotoCard';

interface PropriedadesGaleria {
  fotos: Foto[];
  carregando: boolean;
  erro: string | null;
}

// mensagem enquanto carrega as fotos
export default function Galeria({ fotos, carregando, erro }: PropriedadesGaleria) {
  if (carregando) {
    return (
      <div className="loading">
        <p>Carregando fotos de Marte...</p>
      </div>
    );
  }

 
  if (erro) {
    return (
      <div className="error">
        <p>Erro ao carregar fotos: {erro}</p>
        <p>Tente novamente com filtros diferentes.</p>
      </div>
    );
  }
 // se nao houver fotos com os filtros selecionados
  if (fotos.length === 0) {
    return (
      <div className="error">
        <p>Nenhuma foto encontrada</p>
        <p>Tente ajustar os filtros ou escolher uma data diferente.</p>
      </div>
    );
  }

  // se houver fotos com os filtros selecionados, exibe as fotos no formato do componente CartaoFoto
  return (
    <div className="container">
      <div className="gallery">
        {fotos.map((foto) => (
          <CartaoFoto key={foto.id} foto={foto} />
        ))}
      </div>
    </div>
  );
}