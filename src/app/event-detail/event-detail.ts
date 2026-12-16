import { DatePipe, CurrencyPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EVENTS } from '../events/events';

@Component({
  selector: 'app-event-detail',
  imports: [DatePipe, CurrencyPipe, RouterLink],
  templateUrl: './event-detail.html',
  styleUrl: './event-detail.css',
})
export class EventDetail {
  readonly id = input.required<string>();
  readonly event = computed(() => EVENTS.find((item) => item.id === Number(this.id())));
}

