import { Component, inject } from '@angular/core';
import { DialogRef } from '@angular/cdk/dialog';
import { TranslatePipe } from '@ngx-translate/core';
import { PrivacyContent } from '../privacy-content/privacy-content';

/**
 * The privacy policy in a dialog, opened from the contact form's consent text.
 * The form stays on the page underneath, so nothing typed into it is lost.
 * Closes with the "Go Back" buttons, a click on the backdrop or Escape.
 */
@Component({
  imports: [TranslatePipe, PrivacyContent],
  selector: 'app-privacy-dialog',
  styleUrl: './privacy-dialog.scss',
  templateUrl: './privacy-dialog.html',
})
export class PrivacyDialog {
  /** Reference to this open dialog, used to close it. */
  private dialogRef = inject(DialogRef);

  /** Closes the dialog. */
  close() {
    this.dialogRef.close();
  }
}
