import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowLeft, ArrowUpRight, Wrench, Building2, Check, Code2 } from 'lucide-react';
import logo from '@/assets/tupatech-logo.png.asset.json';
import { Dashboard } from '@/components/system-dashboard';

export const Route = createFileRoute('/sistemas')({
  head: () => ({ meta: [
    { title: 'MechUp e Carnegie — Sistemas TupãTech' },
    { name: 'description', content: 'Conheça o MechUp para gestão de oficinas e o Carnegie para gestão de obras. Sistemas TupãTech para organizar a operação do seu negócio.' },
    { property: 'og:title', content: 'Conheça os sistemas da TupãTech' },
    { property: 'og:description', content: 'MechUp e Carnegie: tecnologia aplicada à rotina de oficinas e obras.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: SystemsPage,
});

function SystemsPage() {
  return <div className="site-shell systems-page">
    <header className="header"><div className="container header-inner">
      <Link to="/" className="brand" aria-label="TupãTech, início"><img src={logo.url} width="44" height="44" alt=""/><span>tupã<span className="brand-accent">tech</span><span className="brand-dot">.</span></span></Link>
      <Link to="/" className="inline-link"><ArrowLeft size={16}/> Voltar ao site</Link>
    </div></header>
    <main>
      <section className="systems-intro"><div className="woven-mesh" aria-hidden="true"/><div className="container">
        <div className="eyebrow"><span/> SISTEMAS TUPÃTECH</div>
        <h1>Uma rotina mais simples.<br/><span className="gradient-text">Um negócio mais conectado.</span></h1>
        <p>Cada operação tem seus desafios. Conheça duas soluções pensadas para reunir informações, organizar processos e acompanhar o que acontece no seu negócio.</p>
        <div className="systems-jump"><a href="#mechup" className="button outline"><Wrench size={17}/> Conhecer MechUp</a><a href="#carnegie" className="button outline"><Building2 size={17}/> Conhecer Carnegie</a></div>
      </div></section>
      <div className="container systems-catalog">
        {[{id:'mechup', name:'MechUp', category:'01 — GESTÃO DE OFICINAS', icon:Wrench, title:'Da entrada do veículo à organização dos serviços.', text:'Uma apresentação da solução para oficinas que precisam reunir serviços, clientes e veículos em um só lugar, com uma visão mais clara da rotina.', items:[['Ordens de serviço','Organize os serviços e acompanhe o que está pendente ou concluído.'],['Clientes e veículos','Mantenha as informações da operação conectadas.'],['Visão da oficina','Consulte uma visão geral para apoiar o acompanhamento do trabalho.']]}, {id:'carnegie', name:'Carnegie', category:'02 — GESTÃO DE OBRAS', icon:Building2, title:'Do planejamento ao acompanhamento de cada etapa.', text:'Uma apresentação da solução para conectar projetos, cronogramas e equipes, ajudando a manter as informações da obra organizadas ao longo do trabalho.', items:[['Projetos','Reúna as informações de cada obra em um contexto organizado.'],['Cronogramas','Acompanhe etapas e tenha mais clareza sobre o andamento dos projetos.'],['Equipes','Conecte o planejamento às pessoas que fazem a obra acontecer.']]}].map(system => <section id={system.id} key={system.id} className={`system-detail ${system.id==='carnegie'?'system-construction':''}`}>
          <div className="system-detail-copy"><span className="project-category">{system.category}</span><h2><system.icon size={30}/>{system.name}</h2><h3>{system.title}</h3><p>{system.text}</p><ul>{system.items.map(([title,text])=><li key={title}><Check size={16}/><div><strong>{title}</strong><span>{text}</span></div></li>)}</ul>
            <Link to="/" hash="contato" className="button primary">Conversar sobre o {system.name} <ArrowUpRight size={17}/></Link>
          </div>
          <div className="system-detail-visual"><Dashboard construction={system.id==='carnegie'}/><p>Apresentação ilustrativa · telas e números de exemplo</p></div>
        </section>)}
        <section className="systems-custom"><Code2 size={30}/><div><h2>Seu desafio é diferente?</h2><p>Também desenvolvemos software sob medida para empresas de vários setores. Conte sua ideia para avaliarmos juntos o melhor caminho.</p></div><Link to="/" hash="contato" className="button outline">Falar sobre minha ideia <ArrowUpRight size={17}/></Link></section>
      </div>
    </main>
    <footer className="footer"><div className="container footer-bottom"><span>© {new Date().getFullYear()} TupãTech. Tecnologia com propósito.</span><a href="mailto:tupatech2@gmail.com">tupatech2@gmail.com</a></div></footer>
  </div>;
}