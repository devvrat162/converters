import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  {
    path: 'image-to-pdf',
    loadComponent: () => import('./components/image-to-pdf/image-to-pdf').then(c => c.ImageToPdfComponent),
  },
  {
    path: 'word-to-pdf',
    loadComponent: () => import('./components/word-to-pdf/word-to-pdf').then(c => c.WordToPdfComponent),
  },
  {
    path: 'ppt-to-pdf',
    loadComponent: () => import('./components/ppt-to-pdf/ppt-to-pdf').then(c => c.PowerpointToPdfComponent),
  },
  {
    path: 'pdf-to-word',
    loadComponent: () => import('./components/pdf-to-word/pdf-to-word').then(c => c.PdfToWordComponent),
  },
  {
    path: 'pdf-to-jpg',
    loadComponent: () => import('./components/pdf-to-jpg/pdf-to-jpg').then(c => c.PdfToJpgComponent),
  },
  {
    path: 'html-to-pdf',
    loadComponent: () => import('./components/html-to-pdf/html-to-pdf').then(c => c.HtmlToPdfComponent),
  },
];