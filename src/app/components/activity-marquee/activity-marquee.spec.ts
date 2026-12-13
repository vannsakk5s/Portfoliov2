import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActivityMarquee } from './activity-marquee';

describe('ActivityMarquee', () => {
  let component: ActivityMarquee;
  let fixture: ComponentFixture<ActivityMarquee>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActivityMarquee],
    }).compileComponents();

    fixture = TestBed.createComponent(ActivityMarquee);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
