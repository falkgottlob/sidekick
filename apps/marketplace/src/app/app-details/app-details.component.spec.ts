import { ComponentFixture, TestBed, waitForAsync } from "@angular/core/testing";

import { AppDetails } from "./app-details.component";

describe("AppDetails", () => {
  let component: AppDetails;
  let fixture: ComponentFixture<AppDetails>;

  beforeEach(
    waitForAsync(() => {
      TestBed.configureTestingModule({
        declarations: [AppDetails]
      }).compileComponents();
    })
  );

  beforeEach(() => {
    fixture = TestBed.createComponent(AppDetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
