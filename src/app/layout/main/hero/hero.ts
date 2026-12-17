import { Component, DestroyRef, ElementRef, afterNextRender, inject, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * Hero section with polaroid, "Hello World" button, animated job title,
 * "Get in Touch" button and social links.
 */
@Component({
  imports: [RouterLink, TranslatePipe],
  selector: 'app-hero',
  styleUrl: './hero.scss',
  templateUrl: './hero.html',
})
export class Hero {
  /** Letters of "DEVELOPER", animated one by one in the template. */
  devChars = 'DEVELOPER'.split('');
  /** Letters of "Frontend", animated one by one in the template. */
  frontChars = 'Frontend'.split('');

  /** Text box of the "Hello World" button, its width follows the shown text. */
  private swap = viewChild.required<ElementRef<HTMLElement>>('swap');
  /** Default text ("Hello World"). */
  private swapDefault = viewChild.required<ElementRef<HTMLElement>>('swapDefault');
  /** Hover text ("Hi. I'm Wanja Mueller"). */
  private swapHover = viewChild.required<ElementRef<HTMLElement>>('swapHover');
  /** Text box of the "Get in Touch" button, its width follows the text. */
  private touchBox = viewChild.required<ElementRef<HTMLElement>>('touchBox');
  /** Text of the "Get in Touch" button. */
  private touchText = viewChild.required<ElementRef<HTMLElement>>('touchText');

  /**
   * Measures the button texts and passes their widths to the CSS, so the "Hello World"
   * and "Get in Touch" buttons always fit their text and resize smoothly.
   */
  constructor() {
    const destroyRef = inject(DestroyRef);

    // measured again after a language switch, once the font has loaded
    // and when the font size changes with the screen width
    afterNextRender(() => {
      const box = this.swap().nativeElement;
      const def = this.swapDefault().nativeElement;
      const hover = this.swapHover().nativeElement;
      const touchBox = this.touchBox().nativeElement;
      const touchText = this.touchText().nativeElement;

      const measure = () => {
        box.style.setProperty('--w-default', `${def.offsetWidth}px`);
        box.style.setProperty('--w-hover', `${hover.offsetWidth}px`);
        touchBox.style.setProperty('--w-text', `${touchText.offsetWidth}px`);
      };

      const observer = new ResizeObserver(measure);
      observer.observe(def);
      observer.observe(hover);
      observer.observe(touchText);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
