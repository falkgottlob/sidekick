import { HttpClient, HttpParams, HttpHeaders } from "@angular/common/http";
import { Component, OnDestroy, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { OpenChannelCredentials } from "@commure/sidekick-utils";
import { CmsContentService } from "@core/services/cms-content-service/cms-content-service.service";
import { ElectronService } from "@core/services/electron-ipc-service/electron-ipc-service";
import { environment } from "@env";
import { LoadingBarService } from "@ngx-loading-bar/core";
import { LoadingBarState } from "@ngx-loading-bar/core/loading-bar.state";
import {
  AppCategoryDetail,
  Filter
} from "@openchannel/angular-common-components";
import {
  SiteConfigService,
  TitleService,
  AppResponse
} from "@openchannel/angular-common-services";
import { forIn } from "lodash";
import { Observable, of, Subject, zip } from "rxjs";
import { forkJoin } from "rxjs/internal/observable/forkJoin";
import { catchError, takeUntil, tap } from "rxjs/operators";

import { pageConfig } from "../../assets/data/config-data";
import { AppDisplayDetails } from "../app-details/app-details.component";

interface ExpectedAppFetch {
  count: number;
  list: AppResponse[];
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

interface CmsData {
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
  categories: AppCategoryDetail[] = [];
  sidebarFilters: Filter[] = [];

  homePageConfig: any;
  categoriesData: any[] = [];
  filterCollapsed = true;
  fetchedOpenChannelApps: ExpectedAppFetch;

  gallery: GalleryItem[];
  loader: LoadingBarState;

  cmsData: CmsData = {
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

  openChannelCredentials?: OpenChannelCredentials;
  openChannelCredentialsPromise: Promise<void>;

  constructor(
    electronService: ElectronService,
    private http: HttpClient,
    private loadingBar: LoadingBarService,
    private siteService: SiteConfigService,
    private titleService: TitleService,
    private cmsService: CmsContentService,
    public router: Router
  ) {
    this.openChannelCredentialsPromise = electronService
      .getOpenChannelCredentials()
      .then(res => {
        this.openChannelCredentials = res;
      })
      .catch(e => console.error(e));
  }

  ngOnInit(): void {
    this.loader = this.loadingBar.useRef();
    this.setTagLineToPageTitleService();
    this.getPageConfig();
    this.initCmsData();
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
  /**
   * Fetch all apps from openchannel and order them by name in asc.
   * @returns An Observable with ExpectedAppFetch interface.
   */
  fetchAllOpenChannelApps() {
    const params = new HttpParams({ fromString: "sort={name:1}" });
    return this.http.get(`${environment.apiUrl}v2/apps`, { params }).pipe(
      catchError(
        this.handleError("fetchAllOpenChannelApps", {
          count: 0,
          list: [],
          pageNumber: 0,
          pages: 0
        })
      )
    ) as Observable<ExpectedAppFetch>;
  }

  fetchOwnedOpenChannelApps() {
    const httpOptions = {
      headers: new HttpHeaders({
        "Cache-Control": "no-cache"
      })
    };
    return this.http
      .get(
        `${environment.apiUrl}v2/apps?isOwner=true&userId=${this.openChannelCredentials.userId}`,
        httpOptions
      )
      .pipe(
        catchError(
          this.handleError("fetchOwnedOpenChannelApps", {
            count: 0,
            list: [],
            pageNumber: 0,
            pages: 0
          })
        )
      ) as Observable<ExpectedAppFetch>;
  }

  getApps(): Observable<AppDisplayDetails[]> {
    let filteredApps = [];

    this.openChannelCredentialsPromise.then(() => {
      zip(
        this.fetchAllOpenChannelApps(),
        this.fetchOwnedOpenChannelApps()
      ).subscribe(([allApps, ownedApps]) => {
        const ownedIds = new Set(ownedApps.list.map(app => app.appId));

        const mappedApps: AppDisplayDetails[] = allApps.list.map(
          (app: AppResponse) => {
            return {
              id: app.appId,
              name: app.name,
              summary: app.customData.summary,
              categories: app.customData.categories.concat(
                app.customData["other-categories"]
              ),
              icon: `https:${app.customData.icon}`,
              model: app.model[0],
              isInstalled: ownedIds.has(app.appId),
              bundle: app.customData?.bundle,
              isLoading: false,
              version: app.version
            };
          }
        );
        filteredApps = mappedApps;
        this.generatedDisplay = mappedApps;
      });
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

  onCollapseChanged(status: boolean): void {
    this.filterCollapsed = status;
  }

  initCmsData(): void {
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
      bottomCalloutButtonText: contentCallout?.button?.text || "",
      bottomCalloutButtonLocation: contentCallout?.button?.location || ""
    };
  }
}
