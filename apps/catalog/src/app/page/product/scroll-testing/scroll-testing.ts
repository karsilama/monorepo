import { ViewportScroller } from "@angular/common";
import { Component, DestroyRef, inject } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { RouterLink } from "@angular/router";
import { map } from "rxjs";
import { HighlightService } from "../../../core/utils/highlight.service";

@Component({
  selector: "product-scroll-testing",
  templateUrl: "./scroll-testing.html",
  styles: `
    .highlight {
      animation: highlight-fade 2s ease-out forwards;
    }

    @keyframes highlight-fade {
      from {
        background-color: rgb(254, 240, 138);
      }
      to {
        background-color: transparent;
      }
    }
  `,
  imports: [RouterLink],
})
export class ScrollTesting {
  public readonly ids = Array.from({ length: 100 }, (_, index) => index + 1);
  public fixedHeaders = inject(ViewportScroller).setOffset([0, 120]);

  public highlightService = inject(HighlightService);

  public highlightedId = toSignal(
    this.highlightService.highlighted$.pipe(map((x) => +(x ?? 0))),
  );

  private destroyRef = inject(DestroyRef);
}
