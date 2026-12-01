import fs from 'node:fs';
import path from 'node:path';
const projects = JSON.parse(fs.readFileSync('src/data/projects.json','utf8'));
const ids = new Set();
for (const project of projects) {
  const label = project.id || '(senza id)';
  const fail = message => {throw new Error(`Progetto ${label}: ${message}`);};
  if (!project.id || ids.has(project.id)) fail('id mancante o duplicato');
  ids.add(project.id);
  if (!project.name && !project.title) fail('nome mancante');
  if (!['website','mobile','webapp'].includes(project.category)) fail('categoria non valida');
  if (project.imageType && !['screenshot','icon'].includes(project.imageType)) fail('imageType deve essere screenshot oppure icon');
  if (!project.image?.startsWith('/projects/')) fail('immagine richiesta in /projects/');
  const root = path.resolve('public/projects');
  const file = path.resolve('public', '.' + project.image);
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) fail(`immagine non trovata: ${project.image}`);
  if (!/^https:\/\//.test(project.liveUrl || '')) fail('link HTTPS mancante');
  if (project.tags && !Array.isArray(project.tags)) fail('tags deve essere una lista');
}
console.log(`Verificati ${projects.length} progetti: immagini, ID e link validi.`);
