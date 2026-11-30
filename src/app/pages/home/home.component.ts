import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  signal,
  viewChild,
} from '@angular/core';
import { SplitMarkerPipe } from '../../pipes/split-marker.pipe';
import { PROJECTS } from '../../data/projects';

interface Stop {
  id: string;
  planet: string;
  title: string;
  period: string;
  description: string;
  kind: 'formation' | 'experience' | 'future';
}

interface Planet {
  name: string;
  label: string;
  orbit: number;
  size: number;
  speed: number;
  phase: number;
  moons: number;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [SplitMarkerPipe],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements AfterViewInit {
  protected readonly scrollProgress = signal(0);
  protected readonly journeyFill = signal(0);
  protected readonly contactSent = signal(false);
  private readonly scrollYpx = signal(0);

  private readonly journeyTrack = viewChild<ElementRef<HTMLDivElement>>('track');

  private readonly reducedMotion =
    typeof matchMedia !== 'undefined' &&
    matchMedia('(prefers-reduced-motion: reduce)').matches;

  protected readonly planets: Planet[] = [
    { name: 'mercury', label: 'Mercure', orbit: 16, size: 8, speed: 10, phase: 40, moons: 0 },
    { name: 'venus', label: 'Vénus', orbit: 26, size: 14, speed: 8, phase: 200, moons: 0 },
    { name: 'earth', label: 'Terre', orbit: 36, size: 15, speed: 6.5, phase: 310, moons: 1 },
    { name: 'mars', label: 'Mars', orbit: 46, size: 11, speed: 5.5, phase: 120, moons: 0 },
    { name: 'jupiter', label: 'Jupiter', orbit: 62, size: 34, speed: 4, phase: 250, moons: 4 },
    { name: 'saturn', label: 'Saturne', orbit: 76, size: 28, speed: 3, phase: 90, moons: 3 },
    { name: 'uranus', label: 'Uranus', orbit: 88, size: 20, speed: 2.2, phase: 160, moons: 2 },
    { name: 'neptune', label: 'Neptune', orbit: 98, size: 19, speed: 1.8, phase: 20, moons: 1 },
    { name: 'pluto', label: 'Pluton', orbit: 106, size: 7, speed: 1.4, phase: 285, moons: 1 },
  ];

  protected readonly projects = PROJECTS;

  protected readonly stops: Stop[] = [
    { id: 'lma', planet: 'Moon', title: 'Lycée Militaire d’Aix-en-Provence', period: '1998–2001', description: 'Baccalauréat Scientifique, puis classes préparatoires MPSI–PSI. Une formation militaire exigeante pour devenir élève Officier qui a posé les bases de mon parcours.', kind: 'formation' },
    { id: 'nell-armonia', planet: 'Venus', title: 'Nell’Armonia', period: '2007–2010', description: 'Ingénieur d’étude et développement, avec des missions de développement autour des solutions de Business Intelligence et Hyperion.', kind: 'experience' },
    { id: 'etna-2011', planet: 'Mercury', title: 'ETNA — Architecte Logiciel', period: '2011–2014', description: 'Formation en alternance et obtention du CNCP Niv. I (équiv Bac + 5) Architecte Logiciel – Développeur d’applications.', kind: 'formation' },
    { id: 'aubay', planet: 'Mars', title: 'AUBAY', period: '2012–2016', description: 'Développement et accompagnement technique autour d’applications et de plateformes d’analyse financière et commerciale.', kind: 'experience' },
    { id: 'akka', planet: 'Asteroid belt', title: 'MATIS qui deviendra AKKA', period: '2016–2019', description: 'Référent technique Java et innovation, tout en faisant des missions de développement, d’architecture et de conseil dans le secteur bancaire et industriel.', kind: 'experience' },
    { id: 'ausy', planet: 'Jupiter', title: 'AUSY qui deviendra Randstad Digital', period: '2020–2026', description: 'Missions de développement senior, de référent technique et d’accompagnement d’équipe dans des contextes variés.', kind: 'experience' },
    { id: 'etna-2026', planet: 'Saturn', title: 'ETNA — Edge Computing & Robotique', period: '2026–2028', description: 'Master of Science Edge Computing et Robotique, en alternance. Formation en cours.', kind: 'formation' },
    { id: 'next-frontier', planet: 'Uranus', title: 'La prochaine frontière', period: 'En exploration', description: 'Je souhaite orienter la suite de mon parcours vers l’informatique embarquée, si possible en robotique mais surtout avec des logiciels intelligents ou avec de l’IA.', kind: 'future' },
  ];

  protected planetAngle(index: number): number {
    const planet = this.planets[index];
    if (this.reducedMotion) {
      return planet.phase;
    }
    return planet.phase + this.scrollProgress() * 360 * planet.speed;
  }

  protected moonSlots(count: number): number[] {
    return Array.from({ length: count }, (_, index) => index);
  }

  protected beltAngle(): number {
    return this.reducedMotion ? 0 : this.scrollProgress() * 360 * 2.5;
  }

  protected kuiperAngle(): number {
    return this.reducedMotion ? 0 : this.scrollProgress() * 360 * 1.1;
  }

  @HostListener('window:scroll')
  @HostListener('window:resize')
  protected onWindowScroll(): void {
    this.scrollYpx.set(window.scrollY);
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
    this.scrollProgress.set(Math.min(Math.max(progress, 0), 1));
    this.updateJourneyFill();
  }

  protected starOffset(factor: number, tile: number): number {
    if (this.reducedMotion) {
      return 0;
    }
    return -((this.scrollYpx() * factor) % tile);
  }

  ngAfterViewInit(): void {
    this.updateJourneyFill();
  }

  private updateJourneyFill(): void {
    const track = this.journeyTrack()?.nativeElement;
    if (!track) {
      return;
    }
    const rect = track.getBoundingClientRect();
    if (rect.height <= 0) {
      return;
    }
    const triggerLine = window.innerHeight * 0.75;
    const fill = (triggerLine - rect.top) / rect.height;
    this.journeyFill.set(Math.min(Math.max(fill, 0), 1));
  }

  protected submitContact(event: Event): void {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    const subject = `Contact portfolio — ${name}`;
    const body = `De : ${name} <${email}>\n\n${message}`;

    window.location.href = `mailto:bostur_l@etna-formation.net?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    this.contactSent.set(true);
  }
}
