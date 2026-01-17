import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  sokeTerm = signal('');
  brukerList = signal([
    { navn: 'Ola Nordmann', alder: 30 },
    { navn: 'Kari Nordkvinne', alder: 25 },
    { navn: 'Per Hansen', alder: 40 },
    { navn: 'Eva Johansen', alder: 22 },
    { navn: 'Lise Olsen', alder: 35 },
    { navn: 'Nina Berg', alder: 28 },
    { navn: 'Randi Birkeland', alder: 33 },
    { navn: 'Eirik Brakstad', alder: 29 }
  ]);

  filtrerteBrukere() {
    const term = this.sokeTerm().toLowerCase();
    return this.brukerList().filter(bruker =>
      bruker?.navn.toLowerCase().includes(term)
    );
  }


}
