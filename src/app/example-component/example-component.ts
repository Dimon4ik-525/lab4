import { Component, signal } from '@angular/core';
import { HoverColor } from '../hover-color';
import { CompoundInterestPipe } from '../compound-interest-pipe';
import { DecimalPipe } from '@angular/common';
import { ContentProjection } from '../content-projection/content-projection';

@Component({
  selector: 'app-example-component',
  imports: [HoverColor, CompoundInterestPipe, DecimalPipe, ContentProjection],
  templateUrl: './example-component.html',
  styleUrl: './example-component.scss',
})
export class ExampleComponent {
  protected color = 'red';
  principal = signal(1000);
  rate = signal(5);
  times = signal(12);
  years = signal(10);
}
