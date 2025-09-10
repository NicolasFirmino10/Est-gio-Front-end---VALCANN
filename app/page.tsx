'use client';

import { useState, useEffect } from 'react';
import ComponenteFiltros from '@/components/Filters';
import Galeria from '@/components/Gallery';
import Paginacao from '@/components/Pagination';
import { Foto, Filtros, RespostaApi } from '@/types';
import Footer from '@/components/Footer';
import Header from '@/components/Header';

const CHAVE_API_NASA = process.env.NEXT_PUBLIC_NASA_API_KEY || 'DEMO_KEY'; //usar a minha api-key ou a de demonstração
const URL_API_NASA = 'https://api.nasa.gov/mars-photos/api/v1/rovers';

export default function Inicio() {
  const [fotos, setFotos] = useState<Foto[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [paginaAtual, setPaginaAtual] = useState(1);
  const [filtros, definirFiltros] = useState<Filtros>({
    rover: 'curiosity',
    camera: '',
    earth_date: '2024-01-15'
    // filtros pré-definidos
  });

  const buscarFotos = async () => {
    setCarregando(true);
    setErro(null);
    
    // Vai rodar a api da NASA com base nos filtros
    try {
      let url = `${URL_API_NASA}/${filtros.rover}/photos?api_key=${CHAVE_API_NASA}&earth_date=${filtros.earth_date}`;
      
      if (filtros.camera) {
        url += `&camera=${filtros.camera}`;
      }

      const resposta = await fetch(url);
      
      if (!resposta.ok) {
        throw new Error('Erro ao carregar fotos');
      }

      //vai separar as fotos da api
      const dados: RespostaApi = await resposta.json();
      let fotosFiltradas = dados.photos;

      setFotos(fotosFiltradas);
      setPaginaAtual(1);

    } catch (err) {
      setErro('Erro ao carregar fotos');
      setFotos([]);
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    buscarFotos();
  }, []);

  const fotosPorPagina = 12;
  const indiceInicio = (paginaAtual - 1) * fotosPorPagina;
  const fotosAtuais = fotos.slice(indiceInicio, indiceInicio + fotosPorPagina);

  return (
    <div>
      <Header />
      <main>
        <ComponenteFiltros
          filtros={filtros}
          MudarFiltros={definirFiltros}
          Buscar={buscarFotos}
          carregando={carregando}
        />
        <Galeria
          fotos={fotosAtuais}
          carregando={carregando}
          erro={erro}
        />
        {fotos.length > 0 && (
          <Paginacao
            paginaAtual={paginaAtual}
            totalFotos={fotos.length}
            fotosPorPagina={fotosPorPagina}
            mudarPagina={setPaginaAtual}
          />
        )}
      </main>
      <Footer />
    </div>
  );
}