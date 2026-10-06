import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ContentText } from './content-text';

describe('ContentText', () => {
  let component: ContentText;
  let fixture: ComponentFixture<ContentText>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContentText],
    }).compileComponents();

    fixture = TestBed.createComponent(ContentText);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
