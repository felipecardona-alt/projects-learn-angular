import { Routes } from '@angular/router';
import { FullscreenMapPage } from './pages/fullscreen-map-page/fullscreen-map-page';
import { MarkersPage } from './pages/markers-page/markers-page';
import { HousePage } from './pages/house-page/house-page';

export const routes: Routes = [
    {
        path: 'fullscreen',
        component: FullscreenMapPage,
        title: 'FullScreen Map'
    },
    {
        path: 'markers',
        component: MarkersPage,
        title: 'Marcadores'
    },
    {
        path: 'houses',
        component: HousePage,
        title: 'Propiedades disponibles'
    },
    {
        path: '**',
        redirectTo: 'fullscreen,'
    }
];
