import Image from 'next/image';
import { riskColours, type MapData } from '@/lib/consulting';

export function RiskMap({ map }: { map: MapData }) {
  return (
    <figure className="case-chart case-map">
      <figcaption>{map.title}</figcaption>
      <Image src={map.src} width={map.width} height={map.height} alt={map.alt} sizes="(max-width: 768px) 90vw, 32rem" />
      <p className="map-legend">
        <span>{map.legend}</span>
        <span className="map-steps">
          {riskColours.map((colour, level) => (
            <span key={colour}>
              <i style={{ background: colour }} />
              {level}
            </span>
          ))}
        </span>
      </p>
      <p className="case-note">{map.note}</p>
    </figure>
  );
}
