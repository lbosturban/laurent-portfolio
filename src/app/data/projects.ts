export interface Project {
  name: string;
  description: string;
  details: string;
  stack: string[];
  url: string;
}

export const PROJECTS: Project[] = [
  {
    name: 'python-quizyfy',
    description: 'Application de quiz interactive développée en Python dans le cadre de l’ETNA 2026.',
    details:
      'Quizyfy permet de répondre à des questionnaires et de suivre ses résultats. Ce projet met en pratique la conception d’une application Python complète, de la modélisation des questions jusqu’à la restitution des scores.',
    stack: ['Python'],
    url: 'https://github.com/lbosturban/python-quizyfy',
  },
  {
    name: 'vuejs-todomanager',
    description: 'Gestionnaire de tâches permettant d’organiser et de suivre ses listes au quotidien.',
    details:
      'TodoManager couvre le cycle de vie d’une tâche : ajout, édition, suivi et clôture. Réalisé avec Vue.js, c’est un exercice complet sur la gestion d’état, les événements et l’interactivité côté client.',
    stack: ['Vue.js', 'JavaScript', 'HTML'],
    url: 'https://github.com/lbosturban/vuejs-todomanager',
  },
  {
    name: 'contact-crm',
    description: 'CRM de gestion de contacts : création de fiches, recherche et suivi des relations.',
    details:
      'Contact CRM permet de créer, rechercher et organiser des fiches contacts. Développé avec Angular et TypeScript, il met en pratique la structuration en composants, la gestion de formulaires et le style responsive en CSS.',
    stack: ['Angular', 'TypeScript', 'CSS'],
    url: 'https://github.com/lbosturban/contact-crm',
  },
  {
    name: 'employee-erm',
    description: 'Employee Relationship Management : suivi et gestion des collaborateurs.',
    details:
      'Employee ERM est une application d’Employee Relationship Management : consultation, suivi et organisation des informations collaborateurs. Réalisée avec Angular et TypeScript, avec une interface responsive en CSS.',
    stack: ['Angular', 'TypeScript', 'CSS'],
    url: 'https://github.com/lbosturban/employee-erm',
  },
];
