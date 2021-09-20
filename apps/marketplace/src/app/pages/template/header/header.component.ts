import { Component, OnDestroy, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import {
  AccessLevel,
  AuthenticationService,
  AuthHolderService,
  Permission,
  PermissionType
} from "@openchannel/angular-common-services";
import { map, takeUntil } from "rxjs/operators";
import { Subject } from "rxjs";
import { CmsContentService } from "@core/services/cms-content-service/cms-content-service.service";

interface HeaderItemDFA {
  label: string;
  location: string;
  authorized: boolean;
}

interface CMSData {
  headerItemsDFA: HeaderItemDFA[];
  headerLogoURL: string;
  pageInfoTitle: string;
  pageInfoSubtext: string;
}

@Component({
  selector: "sidekick-header",
  templateUrl: "./header.component.html",
  styleUrls: ["./header.component.scss"]
})
export class HeaderComponent implements OnInit, OnDestroy {
  isSSO: any;
  isSsoConfigExist = true;

  cmsData: CMSData = {
    headerItemsDFA: [] as HeaderItemDFA[],
    headerLogoURL: "",
    pageInfoTitle: "",
    pageInfoSubtext: ""
  };

  readonly companyPermissions: Permission[] = [
    {
      type: PermissionType.ORGANIZATIONS,
      access: [AccessLevel.MODIFY, AccessLevel.READ]
    },
    {
      type: PermissionType.ACCOUNTS,
      access: [AccessLevel.MODIFY, AccessLevel.READ]
    }
  ];

  private destroy$: Subject<void> = new Subject();

  constructor(
    public router: Router,
    public authHolderService: AuthHolderService,
    private openIdAuthService: AuthenticationService,
    private activatedRoute: ActivatedRoute,
    private cmsService: CmsContentService
  ) {}

  ngOnInit(): void {
    this.isSSO = this.authHolderService?.userDetails?.isSSO;

    this.openIdAuthService
      .getAuthConfig()
      .pipe(
        takeUntil(this.destroy$),
        map(value => !!value)
      )
      .subscribe(
        authConfigExistence => (this.isSsoConfigExist = authConfigExistence)
      );

    this.initCMSData();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  checkIncludesUrl(url1: string, url2?: string): string | boolean | undefined {
    return (
      this.router.url.includes(url1) || (url2 && this.router.url.includes(url2))
    );
  }

  getUrlWithoutFragment(): string {
    let routerPath = this.router.url;
    if (this.activatedRoute.snapshot.fragment) {
      routerPath = routerPath.split("#")[0];
    }
    return routerPath;
  }

  initCMSData(): void {
    const headerData = {
      ...this.cmsService.getContentDefault()["default-header"]
    };
    const bigHeroData = { ...this.cmsService.getContentDefault()["big-hero"] };
    this.cmsData = {
      headerLogoURL: headerData.logo,
      headerItemsDFA: headerData.menu.items,
      pageInfoTitle: bigHeroData.title,
      pageInfoSubtext: bigHeroData.subtext
    };
  }

  // // TODO: implement search bar functionality 
  // searchText: string
  // private readonly DEFAULT_FILTER_ID = "collections";
  // private readonly DEFAULT_FILTER_VALUE_ID = "allApps";
  // enterAction(searchText: string): void {
  //   this.searchText = searchText;
  //   this.goToBrowsePage(
  //     this.DEFAULT_FILTER_ID,
  //     this.DEFAULT_FILTER_VALUE_ID,
  //     searchText
  //   );
  // }

  // goToBrowsePage(
  //   filterId: string,
  //   filterValueId: string,
  //   searchText?: string
  // ): void {
  //   this.router
  //     .navigate(["browse", filterId, filterValueId], {
  //       queryParams: searchText ? { search: searchText } : {}
  //     })
  //     .then(() => window.scrollTo(0, 0));
  // }
}
