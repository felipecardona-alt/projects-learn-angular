import { AfterViewInit, Component, ElementRef, input, signal, viewChild } from '@angular/core';
import * as mapboxgl from 'mapbox-gl/esm';
import { environment } from '../../../environments/environment.development';
import { getRandomColor } from '../../shared/utils/random-color';

mapboxgl.setAccessToken(environment.mapboxKey);

@Component({
  selector: 'mini-maps',
  imports: [],
  templateUrl: './mini-maps.html',
  styles: `
    div {
      height: 260px;
      width: 100%;
      border-radius: 10px;
    }
  `,

})
export class MiniMaps implements AfterViewInit {
  divElement = viewChild<ElementRef>('map');
  map = signal<mapboxgl.Map | null>(null);
  position = input.required<{ lng: number; lat: number }>();
  zoom = input<number>(14);

  async ngAfterViewInit(): Promise<void> {
    if (!this.divElement) return;
    const element = this.divElement()!.nativeElement;
    const initialPosition = this.position();

    const map = new mapboxgl.Map({
      container: element, // container ID
      style: 'mapbox://styles/mapbox/streets-v12', // style URL
      center: initialPosition, // starting position [lng, lat]
      zoom: this.zoom(), // starting zoom
      interactive: false, // disable user interactions
      pitch: 30,
    });

    this.mapListener(map);
    this.buildMarker(map.getCenter(), getRandomColor());
    }

    mapListener(map: mapboxgl.Map) {
      this.map.set(map);
    }

    buildMarker(lngLat: mapboxgl.LngLat, color: string = 'blue') {
      new mapboxgl.Marker({
        draggable: true,
        color,
      })
      .setLngLat(lngLat)
      .addTo(this.map()!);
      }
}
