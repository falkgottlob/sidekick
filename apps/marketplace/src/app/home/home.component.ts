import { Component, OnDestroy, OnInit } from "@angular/core";
import {
  SiteConfigService,
  TitleService
} from "@openchannel/angular-common-services";
import { Observable, of, Subject } from "rxjs";
import { Router } from "@angular/router";
import { HttpClient } from "@angular/common/http";
import { LoadingBarService } from "@ngx-loading-bar/core";
import { LoadingBarState } from "@ngx-loading-bar/core/loading-bar.state";
import { catchError, takeUntil, tap } from "rxjs/operators";
import { forkJoin } from "rxjs/internal/observable/forkJoin";
import { forIn } from "lodash";
import {
  AppCategoryDetail,
  Filter
} from "@openchannel/angular-common-components";
import { CmsContentService } from "@core/services/cms-content-service/cms-content-service.service";
import { environment } from "@env";
import { pageConfig } from "../../assets/data/configData";
import { AppDisplayDetails } from "../app-details/app-details.component";

interface ExpectedAppFetch {
  count: number;
  list: [];
  pageNumber: number;
  pages: number;
}
export interface GalleryItem {
  filterId: string;
  valueId: string;
  label: string;
  description: string;
  data: AppDisplayDetails[];
}

interface CMSData {
  pageInfoTitle: string;
  pageInfoSubtext: string;
  bottomCalloutHeader: string;
  bottomCalloutImageURL: string;
  bottomCalloutDescription: string;
  bottomCalloutButtonText: string;
  bottomCalloutButtonLocation: string;
}

@Component({
  selector: "sidekick-home",
  templateUrl: "./home.component.html",
  styleUrls: ["./home.component.scss"]
})
export class HomeComponent implements OnInit, OnDestroy {
  featuredApp: AppDisplayDetails[] = [];
  categories: AppCategoryDetail[] = [];
  sidebarFilters: Filter[] = [];

  homePageConfig: any;
  categoriesData: any[] = [];
  filterCollapsed = true;
  fetchedOpenChannelApps: ExpectedAppFetch;

  gallery: GalleryItem[];
  loader: LoadingBarState;

  cmsData: CMSData = {
    pageInfoTitle: "",
    pageInfoSubtext: "",
    bottomCalloutHeader: "",
    bottomCalloutImageURL: "",
    bottomCalloutDescription: "",
    bottomCalloutButtonText: "",
    bottomCalloutButtonLocation: ""
  };
  generatedDisplay: AppDisplayDetails[] = [];

  private destroy$: Subject<void> = new Subject();

  private readonly DEFAULT_FILTER_ID = "collections";
  private readonly DEFAULT_FILTER_VALUE_ID = "allApps";

  constructor(
    private http: HttpClient,
    private loadingBar: LoadingBarService,
    private siteService: SiteConfigService,
    private titleService: TitleService,
    private cmsService: CmsContentService,
    public router: Router
  ) {}

  ngOnInit(): void {
    this.loader = this.loadingBar.useRef();
    this.setTagLineToPageTitleService();
    this.getPageConfig();
    this.initCMSData();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.loader?.complete();
  }

  setTagLineToPageTitleService(): void {
    this.siteService
      .getSiteConfigAsObservable()
      .pipe(takeUntil(this.destroy$))
      .subscribe(config =>
        this.titleService.setSpecialTitle(config.tagline, true)
      );
  }

  getPageConfig(): void {
    this.homePageConfig = pageConfig;
    this.getFilters();
  }

  // Getting featured apps separately
  getFeaturedApps(): void {
    this.getApps().subscribe(apps => {
      this.featuredApp = apps;
    });
  }

  getAppsForFilters(filters: Filter[]): void {
    this.gallery = [];

    if (filters) {
      const tempGallery = [].concat(
        ...filters
          .filter(f => f?.values)
          .map(filter =>
            [].concat(
              ...filter.values.map(value => {
                return {
                  valueId: value.id,
                  filterId: filter.id,
                  ...value
                };
              })
            )
          )
      );

      forkJoin(tempGallery.map(() => this.getApps()))
        .pipe(
          tap(allApps =>
            forIn(allApps, (apps, i) => (tempGallery[i].data = apps))
          ),
          takeUntil(this.destroy$)
        )
        .subscribe(() => {
          this.gallery = tempGallery.filter(g => g.data.length > 0);
        });
    }
  }
  private handleError<T>(operation = "operation", result?: T) {
    return (error: any): Observable<T> => {
      // TODO: send the error to remote logging infrastructure
      console.error(`${operation} failed: ${error.message}`);
      // Let the app keep running by returning an empty result.
      return of(result as T);
    };
  }

  fetchOpenChannelApps() {
    return this.http
      .get(`${environment.apiUrl}v2/apps`)
      .pipe(catchError(this.handleError("fetchOpenChannelApps", [])));
  }

  getApps(): Observable<AppDisplayDetails[]> {
    let filteredApps = [];
    this.fetchOpenChannelApps().subscribe((fetchedApps: ExpectedAppFetch) => {
      const mappedApps: AppDisplayDetails[] = fetchedApps.list.map(
        (app: any) => {
          return {
            id: app.appId,
            name: app.name,
            summary: app.customData.summary,
            categories: app.customData.categories,
            icon: `https:${app.customData.icon}`
          };
        }
      );
      filteredApps = mappedApps;
      this.generatedDisplay = mappedApps;
    });
    return of(filteredApps);
  }

  getFilters(): void {
    this.loader.start();
    const list: Filter[] = [
      {
        id: "collections",
        name: "Collections",
        description: "Collections",
        values: [
          {
            id: "allApps",
            label: "All Apps",
            description: "ALL APPS description",
            query: '{"status.value":"approved"}',
            sort: null,
            checked: true
          }
        ]
      }
    ];
    this.getAppsForFilters(list);
  }

  catchSearchText(searchText: string): void {
    this.goToBrowsePage(
      this.DEFAULT_FILTER_ID,
      this.DEFAULT_FILTER_VALUE_ID,
      searchText
    );
  }

  goToBrowsePage(
    filterId: string,
    filterValueId: string,
    searchText?: string
  ): void {
    this.router
      .navigate(["browse", filterId, filterValueId], {
        queryParams: searchText ? { search: searchText } : {}
      })
      .then(() => window.scrollTo(0, 0));
  }

  onCollapseChanged(status: boolean): void {
    this.filterCollapsed = status;
  }

  initCMSData(): void {
    const contentCallout = {
      ...this.cmsService.getContentDefault()["content-callout"]
    };
    const bigHeroData = { ...this.cmsService.getContentDefault()["big-hero"] };
    this.cmsData = {
      pageInfoTitle: bigHeroData.title,
      pageInfoSubtext: bigHeroData.subtext,
      bottomCalloutHeader: contentCallout.title,
      bottomCalloutImageURL: contentCallout.image,
      bottomCalloutDescription: contentCallout.body,
      bottomCalloutButtonText: contentCallout.button.text,
      bottomCalloutButtonLocation: contentCallout.button.location
    };
    /* this.cmsService
      .getContentByPaths({
        pageInfoTitle: "big-hero.title",
        pageInfoSubtext: "big-hero.subtext"
      })
      .subscribe((content: any) => (this.cmsData = content as CMSData));*/
  }
}
