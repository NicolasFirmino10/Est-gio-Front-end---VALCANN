import { Foto } from '@/types';
import Image from 'next/image';

interface PropriedadesCartaoFoto {
  foto: Foto;
}

export default function CartaoFoto({ foto }: PropriedadesCartaoFoto) {
  // fomata a data para o formato brasileiro
  const formatarData = (textoData: string) => {
    const [ano, mes, dia] = textoData.split('-');
    const data = new Date(parseInt(ano), parseInt(mes) - 1, parseInt(dia));
    return data.toLocaleDateString('pt-BR');
  };

  return (
    <div className="photo-card">
      <Image
        src={foto.img_src}
        alt={`Foto de Marte capturada pelo ${foto.rover.name}`}
        width={300}
        height={250}
        style={{ width: '100%', height: '250px', objectFit: 'cover' }}
        loading="lazy"
      />

      <div className="photo-info">
        <h3>Foto #{foto.id}</h3>
        <p>
          <strong>Data:</strong> {formatarData(foto.earth_date)}
        </p>

        <p>
          <strong>Rover:</strong> {foto.rover.name}
        </p>

        <p>
          <strong>Câmera:</strong> {foto.camera.full_name}
        </p>
      </div>
    </div>
  );
}