import { AfterViewInit, Component, computed, ElementRef, signal, viewChild } from '@angular/core';
import * as mapboxgl from 'mapbox-gl/esm';
import { environment } from '../../../environments/environment.development';
import {v4 as UUIDV4} from 'uuid';
import { RadioGroup, RadioOption } from '../../shared/components/radio-group/radio-group';

mapboxgl.setAccessToken(environment.mapboxKey);

const DEFAULT_POSITION: [number, number] = [-75.37892832507542, 6.149060754796576];

interface Marker {
  id: string;
  mapboxMarker: mapboxgl.Marker;
}


@Component({
  selector: 'app-markers-page',
  imports: [RadioGroup],
  templateUrl: './markers-page.html',
})

export class MarkersPage implements AfterViewInit {
  divElement = viewChild<ElementRef>('map');
  map = signal<mapboxgl.Map | null>(null);
  markers = signal<Marker[]>([]);
  radioOptions = computed<RadioOption[]>(() =>
    this.markers().map((marker, index) => ({
      label: `Marcador ${index + 1}`,
      value: marker.id,
    }))
  );
  selectedMarker = signal<string | null>(null);

  async ngAfterViewInit(): Promise<void> {
    if (!this.divElement) return;
    await new Promise(resolve => setTimeout(resolve, 100));
    const element = this.divElement()!.nativeElement;
    const initialPosition = DEFAULT_POSITION;

    const map = new mapboxgl.Map({
      container: element, // container ID
      style: 'mapbox://styles/mapbox/streets-v12', // style URL
      center: initialPosition, // starting position [lng, lat]
      zoom: 14, // starting zoom
    });
    
    this.mapListener(map);
  }

  mapListener(map: mapboxgl.Map) {

    map.on('click', (event) => this.mapClick(event));

    this.map.set(map);
  }

  mapClick(event: mapboxgl.MapMouseEvent) {
    if (!this.map()) return;

    console.log('click', event.lngLat);
    this.buildMarker(event.lngLat, this.markerRandomColor());
  } 

  buildMarker(lngLat: mapboxgl.LngLat, color: string = 'blue') {
    const mapBoxMarker = new mapboxgl.Marker({
      draggable: true,
      color,
    })
    .setLngLat(lngLat)
    .addTo(this.map()!);

    mapBoxMarker.on('dragend', () => {
      const { lng, lat } = mapBoxMarker.getLngLat();
      console.log('dragend', { lng, lat });
    });
    const newMarker: Marker = {
      id: UUIDV4(),
      mapboxMarker: mapBoxMarker
    };
    this.markers.update((markers) => [...markers, newMarker]);
  }

  markerRandomColor() : string {
    const color = '#xxxxxx'.replace(/x/g, (y) =>
      ((Math.random() * 16) | 0).toString(16)
    );
    return color;
  }

}
