import {useEffect, useRef, useState} from 'react';
import {Maximize2, X} from 'lucide-react';

const text = (value, lang) => typeof value === 'string' ? value : value?.[lang] || value?.it || '';

export default function ProjectGallery({projects, lang}) {
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  const trigger = useRef(null);
  const it = lang === 'it';
  useEffect(() => {
    if (!selected) return;
    dialog.current.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [selected]);
  function close() {
    dialog.current.close();
    setSelected(null);
    trigger.current?.focus({preventScroll:true});
  }
  return <>
    <div className="project-grid">
      {projects.map(project => {
        const name = text(project.name || project.title, lang);
        return <article className="project-card" key={project.id}>
          <button className={`project-image project-image--${project.imageType || 'screenshot'}`}
            aria-label={`${it ? 'Ingrandisci' : 'Enlarge'} ${name}`} aria-haspopup="dialog"
            onClick={event => {trigger.current = event.currentTarget; setSelected(project);}}>
            <img src={project.image} alt={text(project.alt, lang) || name} loading="lazy" decoding="async"/>
            <span className="image-zoom"><Maximize2 size={16}/><span>{it ? 'Ingrandisci' : 'Enlarge'}</span></span>
          </button>
          <div className="project-info"><div>
            <p>{text(project.badge, lang)}</p>
            <h3><a href={project.liveUrl} target="_blank" rel="noopener noreferrer">{name}</a></h3>
          </div><a className="project-visit" href={project.liveUrl} target="_blank" rel="noopener noreferrer"
            aria-label={`${it ? 'Visita' : 'Visit'} ${name}`}>{it ? 'Visita' : 'Visit'}</a></div>
          <div className="tags">{(project.tags || []).map((tag, index) => <span key={index}>{text(tag,lang)}</span>)}</div>
        </article>;
      })}
    </div>
    <dialog className="project-preview" ref={dialog} aria-labelledby="project-preview-title"
      onCancel={event => {event.preventDefault(); close();}}
      onClick={event => {if(event.target === event.currentTarget) close();}}>
      {selected && <div className="preview-panel">
        <div className="preview-header"><h2 id="project-preview-title">{text(selected.name || selected.title,lang)}</h2>
          <button autoFocus onClick={close} aria-label={it ? 'Chiudi anteprima' : 'Close preview'}><X size={24}/></button></div>
        <div className="preview-image"><img src={selected.image} alt={text(selected.alt,lang) || text(selected.name || selected.title,lang)}/></div>
        <div className="preview-footer"><a href={selected.image} target="_blank" rel="noopener noreferrer">{it ? 'Apri immagine originale' : 'Open original image'}</a>
          <a className="preview-visit" href={selected.liveUrl} target="_blank" rel="noopener noreferrer">{it ? 'Visita il progetto' : 'Visit project'}</a></div>
      </div>}
    </dialog>
  </>;
}
