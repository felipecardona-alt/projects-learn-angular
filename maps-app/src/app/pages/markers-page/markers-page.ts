import { AfterViewInit, Component, ElementRef, signal, viewChild } from '@angular/core';
import * as mapboxgl from 'mapbox-gl/esm';
import { environment } from '../../../environments/environment.development';

mapboxgl.setAccessToken(environment.mapboxKey);

const DEFAULT_POSITION: [number, number] = [-75.37892832507542, 6.149060754796576];
const POSITION_STORAGE_KEY = 'maps-app.markers-page.position';

@Component({
  selector: 'app-markers-page',
  imports: [],
  templateUrl: './markers-page.html',
  styleUrl: './markers-page.scss',
})

export class MarkersPage implements AfterViewInit {
  divElement = viewChild<ElementRef>('map');
  map = signal<mapboxgl.Map | null>(null);

  private getInitialPosition(): [number, number] {
    const storedPosition = localStorage.getItem(POSITION_STORAGE_KEY);
    if (!storedPosition) return [...DEFAULT_POSITION];

    try {
      const position: unknown = JSON.parse(storedPosition);
      if (
        typeof position === 'object' &&
        position !== null &&
        'lng' in position &&
        'lat' in position &&
        typeof position.lng === 'number' &&
        typeof position.lat === 'number' &&
        Number.isFinite(position.lng) &&
        Number.isFinite(position.lat) &&
        position.lng >= -180 &&
        position.lng <= 180 &&
        position.lat >= -90 &&
        position.lat <= 90
      ) {
        return [position.lng, position.lat];
      }
    } catch (error) {
      console.error('Could not read the saved marker position.', error);
    }

    console.warn('The saved marker position is invalid. Using the default position.');
    localStorage.removeItem(POSITION_STORAGE_KEY);
    return [...DEFAULT_POSITION];
  }

  async ngAfterViewInit(): Promise<void> {
    if (!this.divElement) return;
    await new Promise(resolve => setTimeout(resolve, 100));
    const element = this.divElement()!.nativeElement;
    const initialPosition = this.getInitialPosition();

    const map = new mapboxgl.Map({
      container: element, // container ID
      style: 'mapbox://styles/mapbox/streets-v12', // style URL
      center: initialPosition, // starting position [lng, lat]
      zoom: 14, // starting zoom
    });

    const marker = new mapboxgl.Marker({
      draggable: true,
      color: 'green',
    })
    .setLngLat(initialPosition)
    .addTo(map);

    marker.on('dragend', () => {
      const { lng, lat } = marker.getLngLat();
      const position: [number, number] = [lng, lat];
      localStorage.setItem(POSITION_STORAGE_KEY, JSON.stringify({ lng, lat }));
      map.easeTo({ center: position });
    });
    
    this.mapListener(map);
  }

   mapListener(map: mapboxgl.Map) {

      this.map.set(map);
    }
}
