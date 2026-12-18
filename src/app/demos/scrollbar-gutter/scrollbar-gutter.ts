import { Component, ElementRef, afterNextRender, signal, viewChild } from '@angular/core';
import { SupportBoxComponent } from '../../support-box/support-box';

type ScrollbarGutterMode = {
  id: 'auto' | 'stable' | 'both-edges';
  description: string;
};

@Component({
  selector: 'app-scrollbar-gutter-demo',
  imports: [SupportBoxComponent],
  templateUrl: './scrollbar-gutter.html',
  styleUrl: './scrollbar-gutter.scss',
})
export class ScrollbarGutterDemo {
  readonly modes: ScrollbarGutterMode[] = [
    {
      id: 'auto',
      description:
        'The default. A scrollbar is only shown when the content overflows, so the content area jumps sideways as soon as a scrollbar appears or disappears.',
    },
    {
      id: 'stable',
      description:
        'Space for a classic scrollbar is always reserved on the inline-end edge — even while no scrollbar is shown — so the content area keeps a constant width.',
    },
    {
      id: 'both-edges',
      description:
        'Space for a classic scrollbar is reserved on both the inline-start and inline-end edges, which is handy for symmetric layouts like side-by-side panels.',
    },
  ];

  selectedMode = signal<ScrollbarGutterMode>(this.modes[1]);

  private readonly shortCard = viewChild.required<ElementRef<HTMLElement>>('shortCard');
  private readonly longCard = viewChild.required<ElementRef<HTMLElement>>('longCard');

  readonly shortContentWidth = signal(0);
  readonly longContentWidth = signal(0);

  constructor() {
    afterNextRender(() => {
      const observer = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const width = Math.round(entry.contentRect.width);
          if (entry.target === this.shortCard().nativeElement) {
            this.shortContentWidth.set(width);
          } else if (entry.target === this.longCard().nativeElement) {
            this.longContentWidth.set(width);
          }
        }
      });
      observer.observe(this.shortCard().nativeElement);
      observer.observe(this.longCard().nativeElement);
    });
  }

  selectMode(mode: ScrollbarGutterMode) {
    this.selectedMode.set(mode);
  }
}
