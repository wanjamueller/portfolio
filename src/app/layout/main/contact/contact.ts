import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { Dialog } from '@angular/cdk/dialog';
import { TranslatePipe } from '@ngx-translate/core';
import { PrivacyDialog } from '../../privacy/privacy-dialog/privacy-dialog';

/** Email check: name part, one @, domain, dot and a top-level domain of at least 2 letters. */
const emailPattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
//^[^\s@]+      one or more characters that are not a space or @  (name part)
// @             exactly one @
// [^\s@]+       domain name, again no spaces or @
// \.            a literal dot
// [a-zA-Z]{2,}$ top-level domain: at least 2 letters at the end (de, com, berlin)

/** Name check: words of letters (any language), separated by one apostrophe, space, dot or hyphen. */
const namePattern = /^\p{L}+(?:[' .-]\p{L}+)*\.?$/u;
// ^             start of the text, nothing may come before
// \p{L}+        one or more letters (any language: a, ü, é, ł, 李 …) → the first word
// (?:           start a group (?: means "group only, don't capture it")
//  [' .-]        exactly ONE separator: apostrophe, space, dot or hyphen
//  \p{L}+        followed by one or more letters → the next word part
// )*            the group can repeat 0 or more times → any number of further word parts
// \.?           an optional dot at the very end (for e.g. "Ana M.")
// $             end of the text, nothing may come after
// u             Unicode flag, required for \p{L} to work

/**
 * Validator that requires a minimum number of letters (any language), ignoring spaces,
 * digits and punctuation. An empty field passes, so combine it with `Validators.required`.
 *
 * @param min - Minimum number of letters.
 * @returns A validator that returns `{ minLetters: { required, actual } }` when there are too few letters.
 */
function minLetters(min: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value: string = control.value ?? '';
    if (!value.trim()) return null;
    const letters = value.match(/\p{L}/gu)?.length ?? 0;
    // count the letters:
    //   /\p{L}/  matches one letter of any language
    //   g        global: find ALL matches, not just the first
    //   u        Unicode flag, required for \p{L}
    return letters >= min ? null : { minLetters: { required: min, actual: letters } };
  };
}

/**
 * Contact section with a validated form that sends the message to `contact.php` by email.
 */
@Component({
  imports: [ReactiveFormsModule, TranslatePipe],
  selector: 'app-contact',
  styleUrl: './contact.scss',
  templateUrl: './contact.html',
})
export class Contact {
  /** HTTP client used to send the form to the PHP script. */
  private http = inject(HttpClient);
  /** CDK dialog service, used to show the privacy policy on top of the form. */
  private dialog = inject(Dialog);
  /** Sending state, shown below the form: idle, sending, sent or error. */
  status = signal<'idle' | 'sending' | 'sent' | 'error'>('idle');

  /** The contact form. `website` is a hidden honeypot field that only bots fill in. */
  contactForm = new FormGroup({
    name: new FormControl('', [
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(40),
      Validators.pattern(namePattern),
    ]),
    email: new FormControl('', [
      Validators.required,
      Validators.email,
      Validators.pattern(emailPattern),
    ]),
    help: new FormControl('', [Validators.required, Validators.maxLength(200), minLetters(10)]),
    privacy: new FormControl(false, [Validators.requiredTrue]),
    website: new FormControl(''), // honeypot, stays empty
  });

  /**
   * Opens the privacy policy in a dialog instead of leaving the page, so the form keeps its input.
   * Ctrl/Cmd/Shift clicks are left alone, so the link can still open the full page in a new tab.
   *
   * @param event - Click on the privacy policy link.
   */
  openPrivacy(event: MouseEvent) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    this.dialog.open(PrivacyDialog, {
      width: 'calc(100% - 32px)',
      maxWidth: '1000px',
      ariaLabelledBy: 'privacy-dialog-title',
      autoFocus: 'dialog', // start at the top of the dialog, not on the first button
      backdropClass: 'privacy-backdrop', // darkened and blurred, see styles.scss
    });
  }

  /**
   * Validates and sends the form.
   *
   * Silently ignores bots (honeypot filled in) and prevents double sending.
   * On success the form is reset; on error the text stays.
   * Safety net: if the form is somehow invalid (Send is disabled then), shows all errors.
   */
  onSubmit() {
    if (this.status() === 'sending') return; // no double emails
    this.status.set('idle');

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched(); // safety net: Send is disabled while the form is invalid
      return;
    }

    const { name, email, help, website } = this.contactForm.value;

    if (website) return; // honeypot filled in: this is a bot

    this.status.set('sending');
    this.http
      .post('https://wanjamueller.de/api/contact.php', {
        name,
        email,
        message: help, // the script expects "message"
      })
      .subscribe({
        next: () => {
          this.status.set('sent');
          this.contactForm.reset();
        },
        error: () => this.status.set('error'), // the text stays in the form
      });
  }
}
