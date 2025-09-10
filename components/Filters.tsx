import { Filtros, ROVERS, CAMERAS } from '@/types';

interface PropriedadesFiltros {
  filtros: Filtros;
  MudarFiltros: (filtros: Filtros) => void;
  Buscar: () => void;
  carregando: boolean;
}

export default function ComponenteFiltros({ 
  filtros, 
  MudarFiltros, 
  Buscar, 
  carregando 
}: PropriedadesFiltros) {
  
  const mudançaInput = (campo: keyof Filtros, valor: string) => {
    MudarFiltros({
      ...filtros,
      [campo]: valor
    });
  };

  return (
    <div className="filters">
      <div className="container">
        <h2>Filtros de Busca</h2>
        
        <div className="filter-grid">
          {/* Seletor de Rover */}
          <div className="filter-group">
            <label htmlFor="rover">Selecionar Rover:</label>
            <select
              id="rover"
              value={filtros.rover}
              onChange={(e) => mudançaInput('rover', e.target.value)}
            >
              <option value="">Todos os Rovers</option>
              {ROVERS.map(rover => (
                <option key={rover.value} value={rover.value}>
                  {rover.label}
                </option>
              ))}
            </select>
          </div>

          {/* Seletor de Câmera */}
          <div className="filter-group">
            <label htmlFor="camera">Selecionar Câmera:</label>
            <select
              id="camera"
              value={filtros.camera}
              onChange={(e) => mudançaInput('camera', e.target.value)}
            >
              {CAMERAS.map(camera => (
                <option key={camera.value} value={camera.value}>
                  {camera.label}
                </option>
              ))}
            </select>
          </div>

          {/* Seletor de Data */}
          <div className="filter-group">
            <label htmlFor="date">Data (Terra):</label>
            <input
              id="date"
              type="date"
              value={filtros.earth_date}
              onChange={(e) => mudançaInput('earth_date', e.target.value)}
              max={new Date().toISOString().split('T')[0]} // Não permitir datas futuras
            />
            <small style={{color: '#ccc', marginTop: '5px'}}>
              Datas sugeridas: 2024-01-15, 2023-12-25, 2023-06-15
            </small>
          </div>
        </div>

        <button 
          className="search-button" 
          onClick={Buscar}
          disabled={carregando}
        >
          {carregando ? 'Buscando...' : 'Buscar Fotos'}
        </button>
      </div>
    </div>
  );
}