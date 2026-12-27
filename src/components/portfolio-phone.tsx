import { Link } from '@tanstack/react-router';
import { QRCodeSVG } from 'qrcode.react';
import { ArrowUpRight, ScanLine, Signal, BatteryFull, Wifi } from 'lucide-react';

// Stable public address: never encode localhost or the editor's private preview.
const systemsUrl = 'https://tupa-tech-showcase.lovable.app/sistemas';

export function PortfolioPhone() {
  return <div className="phone-stage">
    <span className="phone-orbit phone-orbit-one" aria-hidden="true"/>
    <span className="phone-orbit phone-orbit-two" aria-hidden="true"/>
    <span className="phone-float-label"><ScanLine size={16}/> Aponte. Descubra. Evolua.</span>
    <div className="floating-phone">
      <div className="phone-screen">
        <div className="phone-status" aria-hidden="true"><span>9:41</span><span><Signal size={12}/><Wifi size={12}/><BatteryFull size={16}/></span></div>
        <div className="phone-camera" aria-hidden="true"/>
        <div className="phone-brand">tupã<span>tech.</span></div>
        <span className="phone-caption">SEU NEGÓCIO, MAIS CONECTADO</span>
        <h4>Conheça o seu<br/>próximo sistema.</h4>
        <Link to="/sistemas" className="qr-link" aria-label="Abrir apresentação dos sistemas pelo QR code">
          <QRCodeSVG value={systemsUrl} size={184} level="M" marginSize={4} bgColor="var(--qr-paper)" fgColor="var(--qr-ink)" title="QR code para conhecer os sistemas da TupãTech"/>
        </Link>
        <p>Abra a câmera do seu celular<br/>e aponte para o QR code.</p>
        <Link to="/sistemas" className="phone-link">MechUp + Carnegie <ArrowUpRight size={13}/></Link>
        <span className="phone-home" aria-hidden="true"/>
      </div>
    </div>
    <div className="phone-shadow" aria-hidden="true"/>
    <span className="phone-stage-caption">DUAS SOLUÇÕES. NOVAS POSSIBILIDADES.</span>
  </div>;
}