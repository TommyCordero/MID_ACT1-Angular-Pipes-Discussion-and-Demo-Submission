import { Component } from '@angular/core';
import {
  AsyncPipe, CurrencyPipe, DatePipe, DecimalPipe, JsonPipe,
  LowerCasePipe, PercentPipe, SlicePipe, TitleCasePipe, UpperCasePipe, KeyValuePipe, I18nPluralPipe, I18nSelectPipe
} from '@angular/common';
import { Observable, interval, map } from 'rxjs';

@Component({
  selector: 'app-pipes-demo',
  imports: [AsyncPipe, CurrencyPipe, DatePipe, DecimalPipe, JsonPipe,
            LowerCasePipe, PercentPipe, SlicePipe, TitleCasePipe, UpperCasePipe, KeyValuePipe, I18nPluralPipe, I18nSelectPipe],
  templateUrl: './pipes-demo.html',
  styleUrl: './pipes-demo.css'
})

export class PipesDemo {
  presentDate = new Date();

  // interval(1000) emits 0,1,2… every second; map() turns each tick into the current time
  time$: Observable<Date> = interval(1000).pipe(map(() => new Date()));

  price = 20000;
  fruits = ['Apple', 'Orange', 'Grapes', 'Mango', 'Kiwi', 'Pomegranate'];

  decimalNum1 = 8.7589623;
  decimalNum2 = 5.43;

  passingRate = 0.8765;
  student = { name: 'juan dela cruz', course: 'BSIT', year: 3 };

  itemCount = 5;
  itemMap: Record<string, string> = {
    '=0': 'No items',
    '=1': '1 item',
    'other': '# items'
  };

  gender = 'female';
  pronounMap: Record<string, string> = {
    male: 'he',
    female: 'she',
    other: 'they'
  };
}