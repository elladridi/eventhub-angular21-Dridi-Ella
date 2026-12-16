import { Component, computed, signal } from '@angular/core';
import { EventItem } from '../event.model';

export const EVENTS: EventItem[] = [
  { id: 1, title: 'Build Your First Angular App', category: 'Workshop', date: '2026-12-20', place: 'Innovation Lab, Campus', price: 0, imageUrl: '/images/angular-workshop.svg', description: 'A practical, beginner-friendly session where you will build a small Angular application, learn about components, and connect a template to TypeScript.' },
  { id: 2, title: 'Designing for Everyone', category: 'Talk', date: '2026-12-22', place: 'Main Auditorium', price: 5, imageUrl: '/images/design-talk.svg', description: 'Explore accessible design, inclusive interfaces, and simple ways to make digital experiences clearer for everyone.' },
  { id: 3, title: 'Campus Football Meetup', category: 'Sport', date: '2026-12-24', place: 'University Sports Field', price: 0, imageUrl: '/images/football.svg', description: 'Meet other students for a friendly five-a-side game. All experience levels are welcome; bring comfortable shoes and water.' },
  { id: 4, title: 'Student Startup Sprint', category: 'Workshop', date: '2026-12-28', place: 'Entrepreneurship Hub', price: 8, imageUrl: '/images/startup.svg', description: 'Turn an idea into a one-page concept with a team. The session covers problem discovery, quick prototyping, and presenting your idea.' },
  { id: 5, title: 'Poetry & Coffee Evening', category: 'Meetup', date: '2027-01-05', place: 'The Reading Room', price: 3, imageUrl: '/images/poetry.svg', description: 'A relaxed evening for listening, sharing a short poem, or simply meeting fellow readers over coffee.' },
  { id: 6, title: 'From Student to Software Engineer', category: 'Talk', date: '2027-01-09', place: 'Engineering Building, Room 204', price: 0, imageUrl: '/images/career-talk.svg', description: 'Recent graduates share practical advice about portfolios, interviews, internships, and starting a first role in software.' },
];

import { EventCard } from '../event-card/event-card';

@Component({
  selector: 'app-events',
  imports: [EventCard],
  templateUrl: './events.html',
  styleUrl: './events.css',
})
export class Events {
  readonly events = EVENTS;
  readonly categories = ['All', ...new Set(EVENTS.map((event) => event.category))];
  readonly selectedCategory = signal('All');
  readonly searchText = signal('');
  readonly favorites = signal<number[]>([]);
  readonly filteredEvents = computed(() => {
    const category = this.selectedCategory();
    const query = this.searchText().trim().toLowerCase();
    return this.events.filter((event) => {
      const matchesCategory = category === 'All' || event.category === category;
      const matchesSearch = !query || `${event.title} ${event.place} ${event.category}`.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  });

  toggleFavorite(id: number): void {
    this.favorites.update((ids) => ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id]);
  }

  isFavorite(id: number): boolean {
    return this.favorites().includes(id);
  }
}

