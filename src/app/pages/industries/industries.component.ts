import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { TranslateService } from '../../core/i18n/translate.service';
import { ConsultModalService } from '../../core/consult-modal.service';
import { SeoService } from '../../core/seo.service';
import { IconComponent, IconName } from '../../shared/icon/icon.component';

interface IndustryItem {
  title: string;
  desc: string;
  points: string[];
}

// One icon per industry, in the order of `industriesItems`.
const INDUSTRY_ICONS: IconName[] = [
  'bank', 'coins', 'cart', 'umbrella', 'book', 'heart', 'store', 'truck', 'factory', 'utensils', 'helmet',
];

@Component({
  selector: 'app-industries',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  templateUrl: './industries.component.html',
  styleUrl: './industries.component.scss',
})
export class IndustriesComponent {
  readonly i18n = inject(TranslateService);
  readonly consult = inject(ConsultModalService);
  private seo = inject(SeoService);

  constructor() {
    effect(() =>
      this.seo.set(this.i18n.t('meta.titles.industries'), this.i18n.t('meta.descriptions.industries')),
    );
  }

  iconFor(index: number): IconName {
    return INDUSTRY_ICONS[index] ?? 'layers';
  }

  get industries(): IndustryItem[] {
    return this.i18n.list<IndustryItem>('industriesItems');
  }
}
