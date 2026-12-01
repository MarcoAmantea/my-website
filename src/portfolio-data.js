// Aggiungi e modifica i progetti in src/data/projects.json.
import entries from './data/projects.json';
export const projects = entries.filter(project => project.published !== false);
