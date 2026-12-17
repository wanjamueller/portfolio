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
  /** Used to stop watching the button texts when the hero is removed. */
  private destroyRef = inject(DestroyRef);

  /**
   * Starts watching the button texts once the hero is on the page, so the "Hello World"
   * and "Get in Touch" buttons always fit their text and resize smoothly.
   */
  constructor() {
    afterNextRender(() => this.watchButtonWidths());
  }

  /**
   * Updates the button widths whenever a button text changes size: after a language switch,
   * once the font has loaded and when the font size changes with the screen width.
   */
  private watchButtonWidths() {
    const texts = [this.swapDefault(), this.swapHover(), this.touchText()];
    const observer = new ResizeObserver(() => this.setButtonWidths());
    texts.forEach((text) => observer.observe(text.nativeElement));
    this.destroyRef.onDestroy(() => observer.disconnect());
  }

  /** Passes the measured text widths to the CSS as `--w-default`, `--w-hover` and `--w-text`. */
  private setButtonWidths() {
    const swap = this.swap().nativeElement;
    swap.style.setProperty('--w-default', `${this.swapDefault().nativeElement.offsetWidth}px`);
    swap.style.setProperty('--w-hover', `${this.swapHover().nativeElement.offsetWidth}px`);
    const touchWidth = this.touchText().nativeElement.offsetWidth;
    this.touchBox().nativeElement.style.setProperty('--w-text', `${touchWidth}px`);
  }
}
