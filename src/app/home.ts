import {
  ChangeDetectionStrategy,
  Component,
  model,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { format } from 'sql-formatter';

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  public readonly query = model('');

  public readonly results = signal<string[]>([]);

  splitQuery(): void {
    const delimiter = '\n\n\n\n\n';
    const query = this.query();
    if (!query) {
      this.results.set([]);
      return;
    }
    this.results.set(
      format(query, { language: 'sql', linesBetweenQueries: 5 })
        .split(delimiter)
        .map((part) => part.trim())
    );
  }
}
