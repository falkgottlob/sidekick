import { first, takeUntil } from "rxjs/operators";
import { CmsContentService } from "@core/services/cms-content-service/cms-content-service.service";
import {
  AuthenticationService,
  SiteConfigService,
  TitleService
} from "@openchannel/angular-common-services";
import { Router } from "@angular/router";
import { LoadingBarState } from "@ngx-loading-bar/core/loading-bar.state";
import { LoadingBarService } from "@ngx-loading-bar/core";
import { Component, OnInit } from "@angular/core";
import { Subject } from "rxjs";
import { siteConfig } from "../assets/data/siteConfig";

@Component({
  selector: "sidekick-root",
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.scss"]
})
export class AppComponent implements OnInit {
  private destroy$: Subject<void> = new Subject();
  private loader: LoadingBarState;

  constructor(
    public router: Router,
    private authenticationService: AuthenticationService,
    private siteService: SiteConfigService,
    public loadingBar: LoadingBarService,
    private titleService: TitleService,
    private cmsService: CmsContentService
  ) {
    this.loader = this.loadingBar.useRef();
  }

  ngOnInit(): void {
    this.initSiteConfig();

    // refresh JWT token if exists`
    this.loader.start();
    this.authenticationService
      .tryLoginByRefreshToken()
      .pipe(takeUntil(this.destroy$))
      .subscribe(
        () => this.loader.stop(),
        () => this.loader.stop()
      );

    // init csrf
    this.authenticationService
      .initCsrf()
      .pipe(takeUntil(this.destroy$), first())
      .subscribe();
  }

  initSiteConfig(): void {
    const config = { ...siteConfig };
    const content = { ...this.cmsService.getContentDefault().site };
    config.title = content.title as string;
    config.favicon.href = content.favicon as string;
    this.siteService.initSiteConfiguration(config);
    /* this.cmsService
      .getContentByPaths({x
        siteTitle: "site.title",
        siteFaviconHref: "site.favicon"
      })
      .subscribe(content => {
        const config = { ...siteConfig };
         config.title = content.siteTitle as string;
        config.favicon.href = content.siteFaviconHref as string;
        this.siteService.initSiteConfiguration(config);
      });*/
  }
}
