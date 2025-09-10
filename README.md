# UniverseEx - Mars Explorer

Uma aplicação web para visualizar e filtrar fotos de Marte capturadas pelos Rovers da NASA.

## Sobre o Projeto

Este projeto foi desenvolvido como parte de um desafio técnico para a VALCANN. A aplicação permite aos usuários:

- ✅ Visualizar fotos de Marte em uma galeria responsiva
- ✅ Filtrar por Rover (Curiosity, Opportunity, Spirit, etc.)
- ✅ Filtrar por tipo de câmera
- ✅ Filtrar por data terrestre
- ✅ Navegar entre páginas com paginação
- ✅ Ver informações detalhadas de cada foto

## Tecnologias Utilizadas

- **Next.js 15** - Framework React
- **TypeScript** - Tipagem estática
- **CSS3** - Estilização com tema espacial
- **NASA Mars Rover Photos API** - Fonte dos dados

## Como Executar

1. **Instalar dependências:**
   ```bash
   npm install
   ```

2. **Executar em modo desenvolvimento:**
   ```bash
   npm run dev
   ```

3. **Abrir no navegador:**
   ```
   http://localhost:3000
   ```

## Estrutura do Projeto

```
├── app/
│   ├── globals.css      # Estilos globais
│   ├── layout.tsx       # Layout principal
│   └── page.tsx         # Página inicial
├── components/
│   ├── Header.tsx       # Cabeçalho
│   ├── Footer.tsx       # Rodapé
│   ├── Filters.tsx      # Filtros de busca
│   ├── Gallery.tsx      # Galeria de fotos
│   ├── PhotoCard.tsx    # Card individual da foto
│   └── Pagination.tsx   # Paginação
├── types/
│   └── index.ts         # Tipos TypeScript
└── README.md
```

## Funcionalidades

### Filtros Disponíveis:
- **Seleção de Rover**: Curiosity, Opportunity, Spirit, Perseverance, Ingenuity
- **Seleção de Câmera**: Todas as câmeras disponíveis dos rovers
- **Data**: Qualquer data desde o início das missões

### Informações Exibidas:
- Data da foto (formato brasileiro)
- Nome do Rover
- Nome completo da câmera

## API Utilizada

- **NASA Mars Rover Photos API**
- Endpoint: `https://api.nasa.gov/mars-photos/api/v1/rovers`
- Documentação: https://api.nasa.gov/#mars-rover-photos

## Desenvolvedor

**Nicolas Firmino**
- Projeto desenvolvido para avaliação técnica
- Estágio Front-end - VALCANN

## Licença

Este projeto foi desenvolvido para fins educacionais e de avaliação técnica.