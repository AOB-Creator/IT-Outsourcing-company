import { ChangeDetectionStrategy, Component, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateService } from '../../core/i18n/translate.service';
import { SeoService } from '../../core/seo.service';
import { IconComponent, IconName } from '../../shared/icon/icon.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { ConsultModalService } from '../../core/consult-modal.service';
import { CONTACT } from '../../core/contact-info';

interface ServiceItem {
  id: string;
  icon: IconName;
  title: string;
  problem: string;
  solution: string;
  tech: string[];
  duration: string;
}

interface WhyItem {
  icon: IconName;
  title: string;
  desc: string;
}

interface ProcessStep {
  num: string;
  title: string;
  desc: string;
}

interface Stat {
  value: string;
  label: string;
}

/** Deterministic rows of 0/1 for the hero background, so prerender and client match. */
function bitRows(seed: number, rows: number, cols: number): string {
  let x = seed;
  const out: string[] = [];
  for (let r = 0; r < rows; r++) {
    let line = '';
    for (let c = 0; c < cols; c++) {
      x = (x * 1103515245 + 12345) % 2147483648;
      const v = (x >> 16) & 15;
      line += v < 3 ? ' ' : String(v & 1);
    }
    out.push(line);
  }
  return out.join('\n');
}

interface PortfolioItem {
  industry: string;
  problem: string;
  solution: string;
  result: string;
  tags: string[];
}

@Component({
  selector: 'app-home',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, IconComponent, RevealDirective],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  readonly i18n = inject(TranslateService);
  readonly consult = inject(ConsultModalService);
  readonly info = CONTACT;
  private seo = inject(SeoService);

  readonly bitsLeft = bitRows(7, 18, 22);
  readonly bitsRight = bitRows(19, 18, 22);
  readonly dialTicks = Array.from({ length: 60 }, (_, i) => ({ a: i * 6, on: i < 52 }));
  readonly miniBars = [38, 52, 44, 60, 48, 66, 58, 92, 62, 54, 70, 50];
  readonly openWhy = signal(0);

  constructor() {
    effect(() => this.seo.set(this.i18n.t('meta.titles.home'), this.i18n.t('meta.descriptions.home')));
  }

  get services(): ServiceItem[] {
    return this.i18n.list<ServiceItem>('servicesItems');
  }

  get whyItems(): WhyItem[] {
    return this.i18n.list<WhyItem>('home.why.items');
  }

  get processSteps(): ProcessStep[] {
    return this.i18n.list<ProcessStep>('home.process.steps');
  }

  get stats(): Stat[] {
    return this.i18n.list<Stat>('home.trust.stats');
  }

  get flowSteps(): string[] {
    return this.i18n.list<string>('home.visual.flowSteps');
  }

  get complianceRows(): { label: string; value: number; bar: boolean }[] {
    const [overdue, pending, done] = this.i18n.list<string>('home.visual.complianceRows');
    return [
      { label: overdue, value: 3, bar: false },
      { label: pending, value: 14, bar: false },
      { label: done, value: 86, bar: true },
    ];
  }

  get feed(): { role: string; action: string }[] {
    const actions = this.i18n.list<string>('home.visual.feed');
    return ['Backend', 'QA', 'PM'].map((role, i) => ({ role, action: actions[i] }));
  }

  toggleWhy(i: number): void {
    this.openWhy.update((open) => (open === i ? -1 : i));
  }

  get cases(): PortfolioItem[] {
    return this.i18n.list<PortfolioItem>('portfolioItems');
  }

  navPath(path: string): string[] {
    return path ? ['/', this.i18n.lang(), path] : ['/', this.i18n.lang()];
  }
}
