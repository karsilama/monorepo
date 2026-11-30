import { Component, inject, input, OnDestroy } from "@angular/core";
import { HighlightService } from "../../../core/utils/highlight.service";

@Component({
  selector: "product-scroll-testing-detail",
  templateUrl: "./scroll-testing-detail.html",
})
export class ScrollTestingDetail implements OnDestroy {
  public readonly id = input<string>("id");
  public highlightService = inject(HighlightService);

  public ngOnDestroy() {
    this.highlightService.highlight(this.id());
  }
}
