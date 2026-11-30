import { Service } from "@angular/core";
import { BehaviorSubject } from "rxjs";

@Service()
export class HighlightService {
  private highlightSub = new BehaviorSubject<string | null>(null);
  public readonly highlighted$ = this.highlightSub.asObservable();

  public highlight(id: string) {
    this.highlightSub.next(id);
  }
}
