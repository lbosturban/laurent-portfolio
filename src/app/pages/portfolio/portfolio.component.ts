import { Component, signal } from '@angular/core';
import { PROJECTS, Project } from '../../data/projects';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.css',
})
export class PortfolioComponent {
  protected readonly projects = PROJECTS;

  protected readonly activeIndex = signal(0);
  protected readonly selectedProject = signal<Project | null>(null);

  protected currentProject(): Project {
    return this.projects[this.activeIndex()];
  }

  protected next(): void {
    this.activeIndex.update((index) => (index + 1) % this.projects.length);
  }

  protected previous(): void {
    this.activeIndex.update(
      (index) => (index - 1 + this.projects.length) % this.projects.length,
    );
  }

  protected openProject(project: Project): void {
    this.selectedProject.set(project);
  }

  protected closeProject(): void {
    this.selectedProject.set(null);
  }
}

