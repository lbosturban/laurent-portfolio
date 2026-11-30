import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
})
export class AboutComponent {
  protected readonly skills = [
    { name: 'Java / JEE', level: 'Expérience confirmée' },
    { name: 'C / C++', level: 'Expérience professionnelle' },
    { name: 'C#', level: 'Expérience professionnelle' },
    { name: 'JavaScript / HTML / CSS', level: 'Pratique professionnelle' },
    { name: 'Unix / Linux', level: 'Environnements pratiqués' },
    { name: 'Architecture logicielle', level: 'Conception & documentation' },
    { name: 'Agile / qualité', level: 'Scrum, Kanban, tests & revues' },
    { name: 'Edge Computing / Robotique', level: 'Formation en cours' },
  ];
}
