import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  Observable, Subscription, filter, from, fromEvent, interval, map, of, range
} from 'rxjs';
import { ajax } from 'rxjs/ajax';

@Component({
  selector: 'app-reactive-demo',
  imports: [],
  templateUrl: './reactive-demo.html',
  styleUrl: './reactive-demo.css'
})
export class ReactiveDemo implements OnInit {
  private destroyRef = inject(DestroyRef);

  numbers$: Observable<number> = of(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

  numbers = signal<number[]>([]);          
  val1 = signal(0);                        
  processedNumbers = signal<number[]>([]); 
  val3 = signal(0);                        
  ticks = signal(0);                        
  clicks = signal(0);                       
  ajaxResult = signal('Not called yet');   
  log = signal<string[]>([]);               

  private intervalSub?: Subscription;

  ngOnInit(): void {
   
    fromEvent<MouseEvent>(document, 'click').pipe(
      takeUntilDestroyed(this.destroyRef)          
    ).subscribe(evt => {
      this.clicks.update(c => c + 1);
      console.log(`Mouse clicked at (${evt.clientX}, ${evt.clientY})`);
    });
  }

  //Activity 1: creating Observables
  runCreation(): void {
    of(1, 2, 3, 4, 5).subscribe(n => console.log('of    ->', n));
    range(1, 10).subscribe(n => console.log('range ->', n));
    from(['BSIT', 'BSCS', 'BSEMC']).subscribe(c => console.log('from  ->', c));
  }

  runAjax(): void {
    this.ajaxResult.set('Loading…');
    const api$ = ajax({
      url: 'https://httpbin.org/delay/1',
      method: 'POST',
      headers: { 'Content-Type': 'application/text' },
      body: 'Hello'
    });
    api$.subscribe({
      next: res => this.ajaxResult.set(`Status ${res.status}: server received "${(res.response as any).data}"`),
      error: err => this.ajaxResult.set('Request failed: ' + err.message)
    });
  }

  //Activity 2: subscribing with an Observer 
  runObserver(): void {
    this.numbers.set([]);
    this.val1.set(0);

    const observer = {
      next: (num: number) => {
        this.numbers.update(list => [...list, num]);  
        this.val1.update(total => total + num);       
        console.log(this.val1());
      },
      error: (err: unknown) => console.log(err),
      complete: () => console.log('Observation completed'),
    };

    this.numbers$.subscribe(observer);
  }

  //Activity 3: operators — filter, map, pipe
  runOperators(): void {
    this.processedNumbers.set([]);
    this.val3.set(0);

    const filterFn = filter((num: number) => num > 5);  
    const mapFn = map((num: number) => num + num);       
    const processedNumbers$ = this.numbers$.pipe(filterFn, mapFn);

    processedNumbers$.subscribe((num: number) => {
      this.processedNumbers.update(list => [...list, num]);
      this.val3.update(total => total + num);
      console.log(this.val3());
    });
  }

  //Activity 4a: interval 
  startInterval(): void {
    if (this.intervalSub) return;                        
    const interval$ = interval(1000);
    this.intervalSub = interval$.pipe(
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(val => {
      this.ticks.set(val);
      console.log('stream 1 ' + val);
    });
  }

  stopInterval(): void {
    this.intervalSub?.unsubscribe();                     
    this.intervalSub = undefined;
  }

  //Activity 5: next(), error() and complete() 
  runCustom(withError: boolean): void {
    this.log.set([]);

    const observable = new Observable<number>(subscriber => {
      subscriber.next(1);
      subscriber.next(2);
      subscriber.next(3);
      const timer = setTimeout(() => {
        if (withError) {
          subscriber.error('server did not respond');
        } else {
          subscriber.next(4);
          subscriber.complete();
        }
      }, 1000);
      return () => clearTimeout(timer);                
    });

    this.addLog('just before subscribe');
    observable.subscribe({
      next: x => this.addLog('got value ' + x),
      error: err => this.addLog('something wrong occurred: ' + err),
      complete: () => this.addLog('done')
    });
    this.addLog('just after subscribe');
  }

  private addLog(message: string): void {
    console.log(message);
    this.log.update(lines => [...lines, message]);
  }
}