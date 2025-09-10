export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>UniverseEx - Exploração Espacial © 2025 </p>
        <p>
          Dados fornecidos pela{' '}
          <a href="https://api.nasa.gov" target="_blank" rel="noopener noreferrer">
            NASA API
          </a>
        </p>
        <p>Desenvolvido por <a target="_blank" href="https://www.linkedin.com/in/nicolas-firmino/">Nicolas Firmino</a> para a exploração de Marte.</p>
      </div>
    </footer>
  );
}