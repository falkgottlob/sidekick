import { Component, Input } from "@angular/core";
import { NgbActiveModal } from "@ng-bootstrap/ng-bootstrap";

@Component({
  selector: "sidekick-confirmation-modal",
  templateUrl: "./confirmation-modal.component.html",
  styleUrls: ["./confirmation-modal.component.scss"]
})
export class ConfirmationModalComponent {
  /** Title at the top of the modal */
  @Input() modalTitle = "";
  /**
   * Main text of the modal. Confirmation text
   */
  @Input() modalText = "";
  /**
   * Text on the Confirm button
   * Default value: OK
   */
  @Input() buttonText = "OK";
  /**
   * Show or hide cancel button
   * Default: true
   */
  @Input() showCancel = true;
  /**
   * Custom text for the Cancel button
   */
  @Input() cancelButtonText = "No, cancel";
  /**
   * Confirm button type.
   */
  currentButtonType = "btn-primary";
  @Input() set buttonType(type: "danger" | "primary") {
    if (type) {
      this.currentButtonType = `btn-${type}`;
    }
  }

  constructor(private modalService: NgbActiveModal) {}

  closeAction(result: boolean) {
    this.modalService.close(result);
  }
}
