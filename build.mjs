import { readFile, writeFile, cp, rm } from 'node:fs/promises';
const site = JSON.parse(await readFile('content/site.json', 'utf8'));
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const services = (site.prestations ?? []).filter(service => service?.nom);
const values = {
  intro: escape(site.intro),
  caseStudy: site.vehicule ? '<section id="realisation" class="case"><div class="wrap duo"><h2>Une réalisation</h2><article><h3>'+escape(site.vehicule)+'</h3><p>'+escape(site.intervention)+'</p></article></div></section>' : '',
  caseLink: site.vehicule ? '<a href="#realisation">Réalisation</a>' : '',
  services: services.map(s => '<details><summary>'+escape(s.nom)+'</summary><p>'+escape(s.description)+'</p><a class="choose" href="#contact" data-service="'+escape(s.nom)+'">Choisir cette prestation ↗</a></details>').join(''),
  options: services.map(s => '<option>'+escape(s.nom)+'</option>').join('')
};
const template = await readFile('template.html','utf8');
await rm('dist',{recursive:true,force:true});
await cp('public','dist',{recursive:true});
await writeFile('dist/index.html',template.replace(/\{\{(\w+)\}\}/g, (_, key) => values[key]));
