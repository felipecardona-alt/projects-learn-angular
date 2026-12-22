import { AfterViewInit, Component, computed, ElementRef, signal, viewChild } from '@angular/core';
import * as mapboxgl from 'mapbox-gl/esm';
import { environment } from '../../../environments/environment.development';
import {v4 as UUIDV4} from 'uuid';
import { RadioGroup, RadioOption } from '../../shared/components/radio-group/radio-group';
import { LngLatLike } from 'mapbox-gl/esm';

mapboxgl.setAccessToken(environment.mapboxKey);

const DEFAULT_POSITION: [number, number] = [-75.37892832507542, 6.149060754796576];

interface Marker {
  id: string;
  mapboxMarker: mapboxgl.Marker;
  coordinates: [number, number];
  color: string;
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
    this.markers().map((marker) => ({
      label: `Lng: ${marker.coordinates[0].toFixed(4)} | Lat: ${marker.coordinates[1].toFixed(4)}`,
      value: marker.id,
      color: marker.color,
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
    const markerId = UUIDV4();
    const mapBoxMarker = new mapboxgl.Marker({
      draggable: true,
      color,
    })
    .setLngLat(lngLat)
    .addTo(this.map()!);

    mapBoxMarker.on('dragend', () => {
      const { lng, lat } = mapBoxMarker.getLngLat();
      this.markers.update((markers) =>
        markers.map((marker) =>
          marker.id === markerId
            ? { ...marker, coordinates: [lng, lat] }
            : marker
        )
      );
    });
    const newMarker: Marker = {
      id: markerId,
      mapboxMarker: mapBoxMarker,
      coordinates: [lngLat.lng, lngLat.lat],
      color,
    };
    this.markers.update((markers) => [...markers, newMarker]);
  }

  markerRandomColor() : string {
    const color = '#xxxxxx'.replace(/x/g, (y) =>
      ((Math.random() * 16) | 0).toString(16)
    );
    return color;
  }

  onMarkerSelected(markerId: string | null) {
    if (markerId === null) return;

    const marker = this.markers().find((item) => item.id === markerId);
    if (!marker) return;

    this.selectedMarker.set(markerId);
    this.flyToMarker(marker.coordinates);
  }

  flyToMarker(lngLat: LngLatLike) {
    const map = this.map();
    if (!map) return;

    map.flyTo({
      center: lngLat,
      zoom: 16,
      essential: true,
    });
  }

  deleteMarker(markerId: string) {
    const marker = this.markers().find((item) => item.id === markerId);
    if (!marker) return;

    marker.mapboxMarker.remove();
    this.markers.update((markers) => markers.filter((item) => item.id !== markerId));

    if (this.selectedMarker() === markerId) {
      this.selectedMarker.set(null);
    }
  }

}
