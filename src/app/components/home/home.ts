import { ChangeDetectionStrategy, Component, signal, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

interface Feature { 
  title: string;
  description: string;
  icon: string;
  link: string;
}

@Component({
  selector: 'app-home',
  imports: [
    CommonModule,
    MatGridListModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    RouterModule
  ],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent implements OnInit, OnDestroy {
  private destroyed = new Subject<void>();
  private breakpointObserver = inject(BreakpointObserver);
  cols = signal(3);

  features: Feature[] = [
    {
      title: 'Image to PDF',
      description: 'Convert JPG, PNG, and other images to PDF.',
      icon: 'image',
      link: '/image-to-pdf'
    },
    {
      title: 'Word to PDF',
      description: 'Convert DOC and DOCX files to PDF.',
      icon: 'description',
      link: '/word-to-pdf'
    },
    {
      title: 'PowerPoint to PDF',
      description: 'Convert PPT and PPTX files to PDF.',
      icon: 'slideshow',
      link: '/ppt-to-pdf'
    },
    {
      title: 'PDF to Word',
      description: 'Convert PDF files back to DOCX.',
      icon: 'edit_document',
      link: '/pdf-to-word'
    },
    {
      title: 'PDF to JPG',
      description: 'Convert PDF pages into high-quality JPG images.',
      icon: 'photo_library',
      link: '/pdf-to-jpg'
    },
    {
      title: 'HTML to PDF',
      description: 'Convert HTML content into a downloadable PDF file.',
      icon: 'html',
      link: '/html-to-pdf'
    }
  ];

  ngOnInit(): void {
    this.breakpointObserver.observe([
      Breakpoints.XSmall,
      Breakpoints.Small,
      Breakpoints.Medium,
      Breakpoints.Large,
      Breakpoints.XLarge
    ]).pipe(takeUntil(this.destroyed)).subscribe(result => {
      if (result.breakpoints[Breakpoints.XSmall]) {
        this.cols.set(1);
      } else if (result.breakpoints[Breakpoints.Small]) {
        this.cols.set(2);
      } else {
        this.cols.set(3);
      }
    });
  }

  ngOnDestroy(): void {
    this.destroyed.next();
    this.destroyed.complete();
  }
}
