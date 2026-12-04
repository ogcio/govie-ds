import { Component, Input } from '@angular/core';
import CoreHeaderNav, { type Props } from '../atoms/header/HeaderNav';

@Component({
  selector: 'gi-header-nav',
  standalone: true,
  imports: [CoreHeaderNav],
  template: `
    <core-header-nav [label]="label" [className]="class" [styles]="style" [id]="id" [dataTestId]="dataTestId">
      <ng-content />
    </core-header-nav>
  `,
  styles: [':host { display: contents; }'],
  host: {
    '[attr.id]': 'null',
    '[attr.class]': 'null',
    '[attr.style]': 'null',
    '[attr.label]': 'null',
    '[attr.datatestid]': 'null',
  },
})
export class GiHeaderNav {
  @Input() class = '';
  @Input() style: Props['styles'];
  @Input({ required: true }) label!: Props['label'];
  @Input() id: Props['id'];
  @Input() dataTestId: Props['dataTestId'];
}
