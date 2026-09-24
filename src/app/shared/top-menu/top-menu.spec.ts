import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ImagesService } from '../../features/services/images-service';
import { TopMenu } from './top-menu';

describe('TopMenu', () => {
  let component: TopMenu;
  let fixture: ComponentFixture<TopMenu>;
  const imagesService = {
    getImageUrl: () => Promise.resolve('https://example.com/sluglogo.png'),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopMenu],
      providers: [
        provideRouter([]),
        { provide: ImagesService, useValue: imagesService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(TopMenu);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders navigation links for all main pages in desktop and mobile menus', () => {
    const links = fixture.nativeElement.querySelectorAll('a[routerLink]') as NodeListOf<HTMLAnchorElement>;
    const destinations = Array.from(links, (link) => link.getAttribute('routerLink'));

    expect(destinations).toEqual([
      '',
      '/team',
      '/clients',
      '/contact',
      '/offers',
      '/team',
      '/clients',
      '/contact',
      '/offers',
    ]);
  });

  it('loads the logo URL from the images service', () => {
    const logo = fixture.nativeElement.querySelector('img[alt="Logo Slug Design"]') as HTMLImageElement;

    expect(logo.getAttribute('src')).toBe('https://example.com/sluglogo.png');
  });
});
