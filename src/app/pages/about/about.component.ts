import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { TranslateService } from '../../core/i18n/translate.service';
import { ConsultModalService } from '../../core/consult-modal.service';
import { SeoService } from '../../core/seo.service';
import { IconComponent, IconName } from '../../shared/icon/icon.component';

interface TeamRole {
  role: string;
  count: string;
}

@Component({
  selector: 'app-about',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  readonly i18n = inject(TranslateService);
  readonly consult = inject(ConsultModalService);
  private seo = inject(SeoService);

  /** Transparency, security, deadlines, long-term partnership. */
  private readonly principleIcons: IconName[] = ['check', 'lock', 'clock', 'users'];

  principleIcon(index: number): IconName {
    return this.principleIcons[index] ?? 'shield';
  }

  constructor() {
    effect(() => this.seo.set(this.i18n.t('meta.titles.about'), this.i18n.t('meta.descriptions.about')));
  }

  get experience(): string[] {
    return this.i18n.list<string>('about.experience');
  }

  get principles(): string[] {
    return this.i18n.list<string>('about.principles');
  }

  get certs(): string[] {
    return this.i18n.list<string>('about.certs');
  }

  get team(): TeamRole[] {
    return this.i18n.list<TeamRole>('teamRoles');
  }
}
