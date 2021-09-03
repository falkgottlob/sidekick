import { Component, OnDestroy, OnInit } from "@angular/core";
import {
  AppsService,
  FrontendService,
  SiteConfigService,
  TitleService
} from "@openchannel/angular-common-services";
import { Observable, of, Subject } from "rxjs";
import { Router } from "@angular/router";
import { pageConfig } from "../../assets/data/configData";
import { LoadingBarService } from "@ngx-loading-bar/core";
import { LoadingBarState } from "@ngx-loading-bar/core/loading-bar.state";
import { catchError, map, takeUntil, tap } from "rxjs/operators";
import { forkJoin } from "rxjs/internal/observable/forkJoin";
import { forIn } from "lodash";
import {
  AppCategoryDetail,
  Filter,
  FullAppData
} from "@openchannel/angular-common-components";
import { CmsContentService } from "@core/services/cms-content-service/cms-content-service.service";

export interface GalleryItem {
  filterId: string;
  valueId: string;
  label: string;
  description: string;
  data: FullAppData[];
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
  featuredApp: FullAppData[] = [];
  categories: AppCategoryDetail[] = [];
  sidebarFilters: Filter[] = [];

  homePageConfig: any;
  categoriesData: any[] = [];
  filterCollapsed = true;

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

  private destroy$: Subject<void> = new Subject();

  private readonly DEFAULT_FILTER_ID = "collections";
  private readonly DEFAULT_FILTER_VALUE_ID = "allApps";
  private readonly featuredFilter = JSON.stringify({
    "attributes.featured": "yes"
  });
  private readonly featuredSort = JSON.stringify({ randomize: 1 });

  constructor(
    private appService: AppsService,
    private frontendService: FrontendService,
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
    //this.getFeaturedApps();
    this.getFilters();
  }

  // Getting featured apps separately
  getFeaturedApps(): void {
    this.getApps(this.featuredSort, this.featuredFilter).subscribe(apps => {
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

      forkJoin(
        tempGallery.map(gallery => this.getApps(gallery.sort, gallery.query))
      )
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

  getApps(sort: string, filter: string): Observable<FullAppData[]> {
    const res = {
      count: 111,
      pages: 28,
      pageNumber: 1,
      list: [
        {
          appId: "609e92259d700e6586ef20d0",
          access: [],
          allow: {},
          attributes: {
            featured: "yes"
          },
          created: 1621008539669,
          customData: {
            checkbox: true,
            email: "ankit.pateloc017@yopmail.com",
            url: "https://www.youtube.com/embed/MEkaqZecpUQ",
            color: "#db3434",
            "dropdown-list": "Cannot",
            "multi-select-lsit": ["2204", "0024", "111oneoone", "2024"],
            number: 400,
            tags: ["111", "222", "4444", "444"],
            "boolean-tags": [true, false],
            "number-tags": [1, 2, 3],
            "video-url": "https://www.youtube.com/watch?v=MEkaqZecpUQ",
            file: "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/609e9caa9d700e6586ef2230.png",
            "multi-file": [
              "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/609e9cb59d700e6586ef2236.png",
              "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/609e9d619d700e6586ef2254.png",
              "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/609e9d599d700e6586ef224f.png"
            ],
            "private-file":
              "600eef547ec0f53371d1c969/private/609e9d8f9d700e6586ef225f.png",
            "multi-private-files": [
              "600eef547ec0f53371d1c969/private/609e9d9d9d700e6586ef226a.png",
              "600eef547ec0f53371d1c969/private/609e9d979d700e6586ef2265.png",
              "600eef547ec0f53371d1c969/private/609e9da69d700e6586ef2270.png"
            ],
            "date-and-time": 1621007776762,
            "single-image":
              "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/609e9de59d700e6586ef227d.jpg",
            "multi-images": [
              "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/609e9dfb9d700e6586ef2285.png",
              "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/609e9e3d9d700e6586ef229b.png"
            ],
            "single-dfa-imagefiles-multi-min-max": [
              {
                "multi-private-files": [
                  "600eef547ec0f53371d1c969/private/609e9e1f9d700e6586ef2292.png",
                  "600eef547ec0f53371d1c969/private/609e9e179d700e6586ef228d.png"
                ],
                "multi-images": [
                  "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/609e9edd9d700e6586ef22d6.png",
                  "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/609e9e8a9d700e6586ef22c7.png"
                ],
                "multi-files": [
                  "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/609e9f1c9d700e6586ef22e2.png",
                  "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/609e9f229d700e6586ef22e8.png"
                ],
                email: "test@test.com",
                "text-field": "jhgjh",
                "long-text":
                  "Long Text Long Text Long Text Long Text Long Text Long Text Long Text Long Text Long Text Long Text",
                "rich-text":
                  '<div class="sign-up__logo result__logo" style="box-sizing: border-box; font-family: Rubik-Regular, sans-serif; font-size: 16px; margin-bottom: 4rem; text-align: center; color: #333333; background-color: #ffffff;"><img class="company-logo" style="box-sizing: border-box; vertical-align: middle; border-style: none; height: 27px;" src="https://aprilreleasemarket.openchannel.site/assets/img/company-logo-2x.png" alt="logo" /></div>\n<div class="result__message" style="box-sizing: border-box; font-family: Rubik-Regular, sans-serif; font-size: 16px; text-align: center; color: #333333; background-color: #ffffff;"><img class="result__message-img" style="box-sizing: border-box; vertical-align: middle; border-style: none; margin-bottom: 3rem;" src="https://aprilreleasemarket.openchannel.site/assets/img/forgot-password-complete-icon.svg" alt="dropdown-icon" />\n<h4 class="result__message-heading" style="box-sizing: border-box; font-family: Rubik-Medium, sans-serif; font-size: 24px; font-weight: 500; margin-top: 0px; margin-bottom: 1rem; line-height: 1.2;">Done!</h4>\n<label class="oc-form-label" style="box-sizing: border-box; font-size: 14px; display: inline-block; margin-bottom: 0px; line-height: 14px;">An activation email has been sent to your inbox.</label></div>\n<p><button class="oc-button oc-button_primary" style="font-family: Rubik-Medium, sans-serif; font-size: 14px; border-radius: 4px; margin: 0px; line-height: inherit; overflow: visible; appearance: button; cursor: pointer; min-height: 52px; min-width: 160px; padding: 10px 20px; position: relative; transition: all 0.3s ease 0s; width: 350px; background-color: #537cfd; color: #ffffff; border: 0px initial #537cfd;"><span class="oc-button__text ng-star-inserted" style="box-sizing: border-box;">Activate account</span></button></p>\n<div class="result__sign-up-message" style="box-sizing: border-box; font-family: Rubik-Regular, sans-serif; font-size: 16px; text-align: center; color: #333333; background-color: #ffffff;"><label class="oc-form-label" style="box-sizing: border-box; font-size: 14px; display: inline-block; margin-bottom: 0px; line-height: 14px;">Don\'t have an account yet?</label><a class="result__link" style="box-sizing: border-box; font-family: Rubik-Medium, sans-serif; font-size: 14px; color: #537cfd; background-color: transparent; cursor: pointer;">&nbsp;Sign Up</a></div>',
                number: 99,
                checkbox: false,
                color: "#a71f1f",
                "boolean-tag1": [true],
                "number-tag": [1, 2, 3],
                "single-file":
                  "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/6086f403172c50767ee16244.txt",
                "private-file":
                  "600eef547ec0f53371d1c969/private/6086f419172c50767ee1624a.webp",
                image:
                  "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/6086f436172c50767ee16252.png",
                "date-time": 1619802600000,
                date: 1619634600000
              },
              {
                "multi-private-files": [
                  "600eef547ec0f53371d1c969/private/609e9e539d700e6586ef22a8.png",
                  "600eef547ec0f53371d1c969/private/609e9e4d9d700e6586ef22a2.png"
                ],
                "multi-images": [
                  "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/609e9e629d700e6586ef22b4.png",
                  "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/60a544e7a871e9005d32e15f.png"
                ],
                "multi-files": [
                  "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/609e9e649d700e6586ef22b9.png",
                  "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/60a544f4a871e9005d32e165.jpg"
                ],
                email: "test@test.com",
                "text-field": "testsfr",
                "long-text":
                  "Long Text Long Text Long Text Long Text Long Text Long Text Long Text Long Text Long Text Long Text",
                "rich-text":
                  '<div class="sign-up__logo result__logo" style="box-sizing: border-box; font-family: Rubik-Regular, sans-serif; font-size: 16px; margin-bottom: 4rem; text-align: center; color: #333333; background-color: #ffffff;"><img class="company-logo" style="box-sizing: border-box; vertical-align: middle; border-style: none; height: 27px;" src="https://aprilreleasemarket.openchannel.site/assets/img/company-logo-2x.png" alt="logo" /></div>\n<div class="result__message" style="box-sizing: border-box; font-family: Rubik-Regular, sans-serif; font-size: 16px; text-align: center; color: #333333; background-color: #ffffff;"><img class="result__message-img" style="box-sizing: border-box; vertical-align: middle; border-style: none; margin-bottom: 3rem;" src="https://aprilreleasemarket.openchannel.site/assets/img/forgot-password-complete-icon.svg" alt="dropdown-icon" />\n<h4 class="result__message-heading" style="box-sizing: border-box; font-family: Rubik-Medium, sans-serif; font-size: 24px; font-weight: 500; margin-top: 0px; margin-bottom: 1rem; line-height: 1.2;">Done!</h4>\n<label class="oc-form-label" style="box-sizing: border-box; font-size: 14px; display: inline-block; margin-bottom: 0px; line-height: 14px;">An activation email has been sent to your inbox.</label></div>\n<p><button class="oc-button oc-button_primary" style="font-family: Rubik-Medium, sans-serif; font-size: 14px; border-radius: 4px; margin: 0px; line-height: inherit; overflow: visible; appearance: button; cursor: pointer; min-height: 52px; min-width: 160px; padding: 10px 20px; position: relative; transition: all 0.3s ease 0s; width: 350px; background-color: #537cfd; color: #ffffff; border: 0px initial #537cfd;"><span class="oc-button__text ng-star-inserted" style="box-sizing: border-box;">Activate account</span></button></p>\n<div class="result__sign-up-message" style="box-sizing: border-box; font-family: Rubik-Regular, sans-serif; font-size: 16px; text-align: center; color: #333333; background-color: #ffffff;"><label class="oc-form-label" style="box-sizing: border-box; font-size: 14px; display: inline-block; margin-bottom: 0px; line-height: 14px;">Don\'t have an account yet?</label><a class="result__link" style="box-sizing: border-box; font-family: Rubik-Medium, sans-serif; font-size: 14px; color: #537cfd; background-color: transparent; cursor: pointer;">&nbsp;Sign Up</a></div>',
                number: 99,
                color: "#a71f1f",
                "boolean-tag1": [true],
                "number-tag": [1, 2, 3],
                "single-file":
                  "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/6086f403172c50767ee16244.txt",
                "private-file":
                  "600eef547ec0f53371d1c969/private/6086f419172c50767ee1624a.webp",
                image:
                  "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/6086f436172c50767ee16252.png",
                "date-time": 1619802600000,
                date: 1619634600000
              },
              {
                "multi-private-files": [
                  "600eef547ec0f53371d1c969/private/609e9e539d700e6586ef22a8.png",
                  "600eef547ec0f53371d1c969/private/609e9e4d9d700e6586ef22a2.png"
                ],
                "multi-images": [
                  "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/609e9e629d700e6586ef22b4.png",
                  "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/60a544e7a871e9005d32e15f.png"
                ],
                "multi-files": [
                  "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/609e9e649d700e6586ef22b9.png",
                  "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/60a544f4a871e9005d32e165.jpg"
                ],
                email: "test@test.com",
                "text-field": "testsfr",
                "long-text":
                  "Long Text Long Text Long Text Long Text Long Text Long Text Long Text Long Text Long Text Long Text",
                "rich-text":
                  '<div class="sign-up__logo result__logo" style="box-sizing: border-box; font-family: Rubik-Regular, sans-serif; font-size: 16px; margin-bottom: 4rem; text-align: center; color: #333333; background-color: #ffffff;"><img class="company-logo" style="box-sizing: border-box; vertical-align: middle; border-style: none; height: 27px;" src="https://aprilreleasemarket.openchannel.site/assets/img/company-logo-2x.png" alt="logo" /></div>\n<div class="result__message" style="box-sizing: border-box; font-family: Rubik-Regular, sans-serif; font-size: 16px; text-align: center; color: #333333; background-color: #ffffff;"><img class="result__message-img" style="box-sizing: border-box; vertical-align: middle; border-style: none; margin-bottom: 3rem;" src="https://aprilreleasemarket.openchannel.site/assets/img/forgot-password-complete-icon.svg" alt="dropdown-icon" />\n<h4 class="result__message-heading" style="box-sizing: border-box; font-family: Rubik-Medium, sans-serif; font-size: 24px; font-weight: 500; margin-top: 0px; margin-bottom: 1rem; line-height: 1.2;">Done!</h4>\n<label class="oc-form-label" style="box-sizing: border-box; font-size: 14px; display: inline-block; margin-bottom: 0px; line-height: 14px;">An activation email has been sent to your inbox.</label></div>\n<p><button class="oc-button oc-button_primary" style="font-family: Rubik-Medium, sans-serif; font-size: 14px; border-radius: 4px; margin: 0px; line-height: inherit; overflow: visible; appearance: button; cursor: pointer; min-height: 52px; min-width: 160px; padding: 10px 20px; position: relative; transition: all 0.3s ease 0s; width: 350px; background-color: #537cfd; color: #ffffff; border: 0px initial #537cfd;"><span class="oc-button__text ng-star-inserted" style="box-sizing: border-box;">Activate account</span></button></p>\n<div class="result__sign-up-message" style="box-sizing: border-box; font-family: Rubik-Regular, sans-serif; font-size: 16px; text-align: center; color: #333333; background-color: #ffffff;"><label class="oc-form-label" style="box-sizing: border-box; font-size: 14px; display: inline-block; margin-bottom: 0px; line-height: 14px;">Don\'t have an account yet?</label><a class="result__link" style="box-sizing: border-box; font-family: Rubik-Medium, sans-serif; font-size: 14px; color: #537cfd; background-color: transparent; cursor: pointer;">&nbsp;Sign Up</a></div>',
                number: 99,
                color: "#a71f1f",
                "boolean-tag1": [true],
                "number-tag": [1, 2, 3],
                "single-file":
                  "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/6086f403172c50767ee16244.txt",
                "private-file":
                  "600eef547ec0f53371d1c969/private/6086f419172c50767ee1624a.webp",
                image:
                  "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/6086f436172c50767ee16252.png",
                "date-time": 1619802600000,
                date: 1619634600000
              }
            ],
            summary:
              '<p><span style="color: #333333; font-family: Rubik-Regular, sans-serif; font-size: 14px; background-color: #ffffff;">Summary</span></p>',
            "multi-level-dfa": [
              {
                "dfa-2": [
                  {
                    "dfa-3": []
                  },
                  {
                    "dfa-3": [
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      },
                      {
                        number: 400
                      }
                    ]
                  }
                ]
              }
            ]
          },
          developerId: "4f6b8ec6-ef70-4435-b775-292525157e4c",
          isLive: true,
          lastUpdated: 1621444663415,
          model: [
            {
              type: "free",
              price: 0,
              trial: 0,
              currency: "USD",
              modelId: "609e92259d700e6586ef20cf",
              license: "single",
              modelType: null
            }
          ],
          name: "AP Application Regression 19May",
          randomize: 1355782903,
          rating: 0,
          restrict: {},
          reviewCount: 0,
          safeName: ["ap-application-regression-14may"],
          statistics: {
            views: {
              "30day": 6,
              "90day": 132,
              total: 27
            },
            developerSales: {
              "30day": 0,
              "90day": 0,
              total: 0
            },
            downloads: {
              "30day": 0,
              "90day": 0,
              total: 0
            },
            totalSales: {
              "30day": 0,
              "90day": 0,
              total: 0
            },
            ownerships: {
              "30day": 0,
              "90day": 0,
              total: 0
            },
            reviews: {
              "30day": 0,
              "90day": 0,
              total: 0
            },
            Views: {
              "30day": 21,
              "90day": 21,
              total: 21
            }
          },
          status: {
            value: "approved",
            lastUpdated: 1621008539662,
            modifiedBy: "administrator",
            reason: ""
          },
          submittedDate: 1621011926627,
          type: "informational",
          version: 8
        },
        {
          appId: "600eef777ec0f53371d1ca4a",
          access: [],
          allow: {},
          attributes: {},
          created: 1611591544400,
          customData: {
            summary: "Collaborate with teammates anytime, anywhere.",
            "contact-email": "support@instasoft.com",
            "terms-of-service-url": "https://www.instasoft.com/colab/terms",
            images: [
              "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/600eef767ec0f53371d1ca24.jpg",
              "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/600eef767ec0f53371d1ca26.jpg",
              "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/600eef777ec0f53371d1ca38.jpg"
            ],
            "website-url": "https://www.instasoft.com/colab",
            "support-url": "https://www.support.instasoft.com/",
            icon: "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/600eef747ec0f53371d1c9cf.png",
            logo: "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/600eef767ec0f53371d1c9ff.png",
            description:
              '<p>With this Application you can collaborate with teammates at any time, from any where in the world. Send an email, text message, start a video call or create a new project thread all in real time. All of your conversations will automatically sync across every device. Login <a title="https://stage1-dashboard.openchannel.io/" href="https://stage1-dashboard.openchannel.io/" target="_blank" rel="noopener">here</a></p>\n<p>Team administrators can create public or private threads, add or remove team members and even invite people from external organizations to collaborate on a project.</p>',
            categories: ["Communication", "Productivity"],
            "decimal-with-default-value-in-decimal": 2.59,
            "only-png":
              "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/604242ccb001725e85102e09.png",
            "dfa-multi": [
              {
                "dfa-multi-level": [
                  {
                    "dfa-image": [
                      {
                        "image-again":
                          "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/60707a1a4c87d83976f238ea.png"
                      }
                    ],
                    "dfa-email": [
                      {
                        email: "UI_org_3@yopmail.com"
                      }
                    ]
                  }
                ],
                url: "https://Test.com"
              },
              {
                "dfa-multi-level": [
                  {
                    "dfa-image": [
                      {
                        "image-again":
                          "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/60707a3d4c87d83976f238f3.png"
                      }
                    ],
                    "dfa-email": [
                      {
                        email: "newIuser2@yopmail.com"
                      }
                    ]
                  }
                ],
                url: "Https://test2.com"
              }
            ],
            "dfa-single": [
              {
                email: "UI_org_3@yopmail.com",
                "text-field": "Text field updatedbm"
              },
              {
                email: "UI_org_3@yopmdddail.com",
                logo: "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/607079df4c87d83976f238e0.png",
                "text-field": "Text field updatedddd"
              }
            ],
            file: null,
            "long-text": "Long Text is required\n",
            "multi-select-list-min-max": [
              "multi-select-list-min-max1",
              "multi-select-list-min-max2"
            ],
            "number-min-max": 12,
            "rich-text":
              '<div class="form-group m-form__group row custom-field" style="box-sizing: border-box; display: flex; flex-wrap: wrap; margin-right: -15px; margin-left: -15px; margin-bottom: 0px; padding-top: 12px; padding-bottom: 12px; color: #575962; font-family: \'Open Sans\', sans-serif; font-size: 13px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; background-color: #ffffff; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;">&nbsp;</div>\n<div class="form-group m-form__group row custom-field" style="box-sizing: border-box; display: flex; flex-wrap: wrap; margin-right: -15px; margin-left: -15px; margin-bottom: 0px; padding-top: 12px; padding-bottom: 12px; color: #575962; font-family: \'Open Sans\', sans-serif; font-size: 13px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; background-color: #ffffff; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;">&nbsp;</div>\n<div class="form-group m-form__group row custom-field" style="box-sizing: border-box; display: flex; flex-wrap: wrap; margin-right: -15px; margin-left: -15px; margin-bottom: 0px; padding-top: 12px; padding-bottom: 12px; color: #575962; font-family: \'Open Sans\', sans-serif; font-size: 13px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; background-color: #ffffff; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;">&nbsp;</div>\n<div class="form-group m-form__group row custom-field" style="box-sizing: border-box; display: flex; flex-wrap: wrap; margin-right: -15px; margin-left: -15px; margin-bottom: 0px; padding-top: 12px; padding-bottom: 12px; background-color: #f7f8fa; color: #575962; font-family: \'Open Sans\', sans-serif; font-size: 13px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;">\n<div class="d-flex field-data col-9" style="box-sizing: border-box; position: relative; width: 978.75px; padding-right: 15px; padding-left: 15px; flex: 0 0 75%; max-width: 75%; display: flex !important;">\n<div class="w-100 basic-text row" style="box-sizing: border-box; display: flex; flex-wrap: wrap; margin-right: -15px; margin-left: -15px; width: 948.75px; font-family: \'Open Sans\', sans-serif; font-size: 14px; line-height: 1.71; color: #2d3137;">\n<div class="w-100" style="box-sizing: border-box; width: 948.75px;"><form class="m-form m-form--state ng-untouched ng-invalid ng-dirty" style="box-sizing: border-box;" action="https://stage1-dashboard.openchannel.io/" novalidate="">\n<div class="form-group m-form__group row" style="box-sizing: border-box; display: flex; flex-wrap: wrap; margin-right: -15px; margin-left: -15px; margin-bottom: 0px; position: relative; padding-top: 0px; padding-bottom: 0px;">\n<div class="col-12 input-wrapper" style="box-sizing: border-box; position: relative; width: 978.75px; padding-right: 15px; padding-left: 15px; flex: 0 0 100%; max-width: 100%;"><span class="error-info text-danger" style="box-sizing: border-box; color: #dc3545 !important; word-break: break-word;">Rich Text is required</span></div>\n</div>\n</form></div>\n</div>\n</div>\n</div>\n<div class="form-group m-form__group row custom-field" style="box-sizing: border-box; display: flex; flex-wrap: wrap; margin-right: -15px; margin-left: -15px; margin-bottom: 0px; padding-top: 12px; padding-bottom: 12px; background-color: #f7f8fa; color: #575962; font-family: \'Open Sans\', sans-serif; font-size: 13px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;">\n<div class="d-flex field-data col-9" style="box-sizing: border-box; position: relative; width: 978.75px; padding-right: 15px; padding-left: 15px; flex: 0 0 75%; max-width: 75%; display: flex !important;">\n<div class="w-100 basic-text row" style="box-sizing: border-box; display: flex; flex-wrap: wrap; margin-right: -15px; margin-left: -15px; width: 948.75px; font-family: \'Open Sans\', sans-serif; font-size: 14px; line-height: 1.71; color: #2d3137;">\n<div class="w-100" style="box-sizing: border-box; width: 948.75px;"><form class="m-form m-form--state ng-untouched ng-invalid ng-dirty" style="box-sizing: border-box;" action="https://stage1-dashboard.openchannel.io/" novalidate="">\n<div class="form-group m-form__group row" style="box-sizing: border-box; display: flex; flex-wrap: wrap; margin-right: -15px; margin-left: -15px; margin-bottom: 0px; position: relative; padding-top: 0px; padding-bottom: 0px;">\n<div class="col-12 input-wrapper" style="box-sizing: border-box; position: relative; width: 978.75px; padding-right: 15px; padding-left: 15px; flex: 0 0 100%; max-width: 100%;"><span class="error-info text-danger" style="box-sizing: border-box; color: #dc3545 !important; word-break: break-word;">Rich Text is required</span></div>\n</div>\n</form></div>\n</div>\n</div>\n</div>\n<div class="form-group m-form__group row custom-field" style="box-sizing: border-box; display: flex; flex-wrap: wrap; margin-right: -15px; margin-left: -15px; margin-bottom: 0px; padding-top: 12px; padding-bottom: 12px; background-color: #f7f8fa; color: #575962; font-family: \'Open Sans\', sans-serif; font-size: 13px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: left; text-indent: 0px; text-transform: none; white-space: normal; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;">\n<div class="d-flex field-data col-9" style="box-sizing: border-box; position: relative; width: 978.75px; padding-right: 15px; padding-left: 15px; flex: 0 0 75%; max-width: 75%; display: flex !important;">\n<div class="w-100 basic-text row" style="box-sizing: border-box; display: flex; flex-wrap: wrap; margin-right: -15px; margin-left: -15px; width: 948.75px; font-family: \'Open Sans\', sans-serif; font-size: 14px; line-height: 1.71; color: #2d3137;">\n<div class="w-100" style="box-sizing: border-box; width: 948.75px;"><form class="m-form m-form--state ng-untouched ng-invalid ng-dirty" style="box-sizing: border-box;" action="https://stage1-dashboard.openchannel.io/" novalidate="">\n<div class="form-group m-form__group row" style="box-sizing: border-box; display: flex; flex-wrap: wrap; margin-right: -15px; margin-left: -15px; margin-bottom: 0px; position: relative; padding-top: 0px; padding-bottom: 0px;">\n<div class="col-12 input-wrapper" style="box-sizing: border-box; position: relative; width: 978.75px; padding-right: 15px; padding-left: 15px; flex: 0 0 100%; max-width: 100%;"><span class="error-info text-danger" style="box-sizing: border-box; color: #dc3545 !important; word-break: break-word;">Rich Text is required</span></div>\n</div>\n</form></div>\n</div>\n</div>\n</div>',
            "tag-min-max": ["tag-min-max2", "tag-min-max3"],
            texts: "text",
            "video-url": null
          },
          developerId: "erp-above",
          isLive: true,
          lastUpdated: 1623781765700,
          model: [
            {
              trial: 0,
              price: 300,
              commission: 0,
              billingPeriodUnit: 1,
              billingPeriod: "monthly",
              license: "single",
              feePayer: "marketplace",
              modelId: "6095263e33e860438a67f998",
              type: "recurring",
              currency: "USD",
              modelType: null
            }
          ],
          name: "Instasoft Messaging (code with fun)",
          randomize: -789888259,
          rating: 375,
          restrict: {},
          reviewCount: 2,
          safeName: ["instasoft-messaging"],
          statistics: {
            views: {
              "30day": 18,
              "90day": 36,
              total: 49203
            },
            developerSales: {
              "30day": 0,
              "90day": 0,
              total: 0
            },
            downloads: {
              "30day": 1228,
              "90day": 3073,
              total: 12460
            },
            totalSales: {
              "30day": 0,
              "90day": 0,
              total: 0
            },
            ownerships: {
              "30day": 1,
              "90day": 1,
              total: 1
            },
            reviews: {
              "30day": 0,
              "90day": 0,
              total: 2
            },
            view: {
              "30day": 1,
              "90day": 1,
              total: 1
            },
            viewss: {
              "30day": 1,
              "90day": 1,
              total: 1
            },
            viewsss: {
              "30day": 1,
              "90day": 1,
              total: 1
            },
            viewssss: {
              "30day": 1,
              "90day": 1,
              total: 1
            },
            aaa: {
              "30day": 2,
              "90day": 2,
              total: 2
            }
          },
          status: {
            lastUpdated: 1623781921212,
            value: "approved",
            reason: "Reason for status",
            modifiedBy: "administrator"
          },
          submittedDate: 1611591544308,
          type: "informational",
          version: 10
        },
        {
          appId: "600eef7a7ec0f53371d1ca93",
          access: [],
          allow: {},
          attributes: {},
          created: 1611591546505,
          customData: {
            summary:
              '<p><strong>Supply chain and ERP management across 130 countries worldwide.</strong></p>\n<p><a href="https://www.google.com" target="_blank" rel="noopener"><strong>Click Here</strong></a></p>\n<ol>\n<li><strong>Chrome Browser - Minimum browser version (down 5-4) + Current Maximum</strong></li>\n<li><strong>For Firefox and Edge only accept Current Latest version</strong></li>\n<li><strong>Same in Mac 4 different versions - 2 Chrome (old + latest)&nbsp; &amp;&nbsp; Safari (low&nbsp; +&nbsp; Latest)</strong></li>\n</ol>',
            "video-url": null
          },
          developerId: "967558ba-4a7a-44bf-aba8-8f0a5eb24db5",
          isLive: true,
          lastUpdated: 1623071952943,
          model: [
            {
              type: "free",
              price: 0,
              trial: 0,
              currency: "USD",
              modelId: "600eef7a7ec0f53371d1ca92",
              license: "single",
              modelType: null
            }
          ],
          name: "Above ERP Global (internal_feature)",
          randomize: 184816542,
          rating: 400,
          restrict: {},
          reviewCount: 1,
          safeName: ["Above-ERP-Global-safeName"],
          statistics: {
            views: {
              "30day": 14,
              "90day": 36,
              total: 70600
            },
            developerSales: {
              "30day": 0,
              "90day": 0,
              total: 0
            },
            downloads: {
              "30day": 2,
              "90day": 2,
              total: 2
            },
            totalSales: {
              "30day": 0,
              "90day": 0,
              total: 0
            },
            ownerships: {
              "30day": 1,
              "90day": 3,
              total: 10
            },
            reviews: {
              "30day": 1,
              "90day": 1,
              total: 2
            },
            installs: {
              "30day": 2,
              "90day": 2,
              total: 12283
            },
            leads: {
              "30day": 3,
              "90day": 3,
              total: 3
            },
            aaa: {
              "30day": 2,
              "90day": 2,
              total: 2
            },
            bbb: {
              "30day": 1,
              "90day": 1,
              total: 1
            }
          },
          status: {
            lastUpdated: 1617697663275,
            value: "approved",
            reason: "",
            modifiedBy: "administrator"
          },
          submittedDate: 1617691129733,
          type: "internal_feature",
          version: 7
        },
        {
          appId: "600eef797ec0f53371d1ca75",
          access: [],
          allow: {},
          attributes: {
            featured: "yes"
          },
          created: 1618566920910,
          customData: {
            summary:
              "If it has an API, we can connect you to it! A combo of pre-built and custom connectors make us the easiest way to connect your entire workflow.",
            "contact-email": "hey@apiconnections.com",
            "terms-of-service-url": "https://www.apiconnections.com/terms",
            images: [
              "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/600eef767ec0f53371d1ca2e.jpg",
              "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/600eef767ec0f53371d1ca23.jpg",
              "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/600eef767ec0f53371d1ca30.jpg"
            ],
            "website-url": "https://www.apiconnections.com",
            "support-url": "https://www.apiconnections.com/support",
            icon: "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/60795eba4eb4456f239e675d.jpg",
            logo: "//stage1-cdn.openchannel.io/600eef547ec0f53371d1c969/public/603e0ca04ebb3b1a8ddfa92a.jpg",
            description:
              "<p>We'll help you understand what, how and most importantly why you could benefit from building integrations. Connecting your many systems and processes can be hard, but we're here to make it easy.</p>\n<p>A combination of pre-made connectors and the ability to custom build your own connectors make use unique. Contacts us to learn more, or dive into our Developer Portal to get started!</p>",
            categories: ["Developer Tools", "File Management"],
            releases: [
              {
                "release-notes":
                  "<p><strong>Lorem ipsum dolor sit amet</strong>, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>",
                file: "600eef547ec0f53371d1c969/private/60427613b001725e851037aa.png",
                version: "1"
              }
            ],
            "private-file":
              "600eef547ec0f53371d1c969/private/604c49ec08478b25af94260b.png",
            "video-url": null
          },
          developerId: "api-connections",
          isLive: true,
          lastUpdated: 1618566920910,
          model: [
            {
              type: "free",
              price: 0,
              trial: 0,
              currency: "USD",
              modelId: "600eef797ec0f53371d1ca74",
              license: "single",
              modelType: null
            }
          ],
          name: "API Plus Connect (downloadable)",
          randomize: 1859654729,
          rating: 500,
          restrict: {},
          reviewCount: 1,
          safeName: ["api-plus-connect"],
          status: {
            value: "approved"
          },
          submittedDate: 1611591545904,
          type: "downloadable",
          version: 9,
          statistics: {
            views: {
              "30day": 16,
              "90day": 30,
              total: 47845
            },
            downloads: {
              "30day": 1,
              "90day": 1,
              total: 11874
            },
            leads: {
              "30day": 1,
              "90day": 1,
              total: 1
            }
          }
        }
      ]
    };
    const mapped = res.list.map(
      app => new FullAppData(app, this.homePageConfig.fieldMappings)
    );

    return of(mapped);
    /* return this.appService.getApps(1, 4, sort, filter).pipe(
            tap(() => this.loader.start()),
            map(res => res.list.map(app => new FullAppData(app, this.homePageConfig.fieldMappings))),
            tap(() => this.loader.complete()),
            catchError(err => {
                this.loader.complete();
                throw err;
            }),
            takeUntil(this.destroy$),
        ); */
  }

  getCategoriesToExplore(filters: Filter[]): void {
    const categoriesConfig = [
      {
        background: "",
        logo: "../../../../assets/img/all-apps-category-icon.svg",
        color: ""
      },
      {
        background: "../../../../assets/img/analytics-category-background.png",
        logo: "../../../../assets/img/analytics-category-icon.svg",
        color: "#907cfe"
      },
      {
        background:
          "../../../../assets/img/communication-category-background.png",
        logo: "../../../../assets/img/communication-category-icon.svg",
        color: "#ff6262"
      },
      {
        background: "../../../../assets/img/management-category-background.png",
        logo: "../../../../assets/img/management-category-icon.svg",
        color: "#81cf7c"
      },
      {
        background: "../../../../assets/img/analytics-category-background.png",
        logo: "../../../../assets/img/productivity-category-icon.svg",
        color: "#907cfe"
      },
      {
        background: "../../../../assets/img/tool-category-background.png",
        logo: "../../../../assets/img/tool-category-icon.svg",
        color: "#4691de"
      }
    ];
    const categoryProps = pageConfig.appListPage.find(
      list => list.type === "filter-values-card-list"
    );
    let categoryIndex = 0;
    if (categoryProps) {
      this.categoriesData = [
        ...filters.find(filter => filter.id === categoryProps.filterId).values
      ];
      this.categoriesData.forEach(data => {
        if (categoryIndex === categoriesConfig.length) {
          categoryIndex = 0;
        }
        const category: AppCategoryDetail = {
          categoryLogo: categoriesConfig[categoryIndex].logo,
          categoryBackgroundImage: categoriesConfig[categoryIndex].background,
          categoryName: data.label,
          categoryTitleColor: categoriesConfig[categoryIndex].color,
          categoryQuery: {
            filterId: categoryProps.filterId,
            valueId: data.id
          }
        };
        this.categories.push(category);
        categoryIndex++;
      });
    }
  }

  getSidebarFilters(filters: Filter[]): void {
    this.sidebarFilters = [...filters];
    for (const filterModel of this.sidebarFilters) {
      filterModel.values = filterModel.values.map(filterValue => {
        return {
          ...filterValue,
          checked: false
        };
      });
    }
  }

  getFilters(): void {
    this.loader.start();
    /* this.frontendService
            .getFilters()
            .pipe(takeUntil(this.destroy$))
            .subscribe(
                result => {
                    this.getCategoriesToExplore(result.list);
                    this.getSidebarFilters(result.list);
                    this.getAppsForFilters(result.list);
                    this.loader.complete();
                },
                () => this.loader.complete(),
            ); */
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
          },
          {
            id: "featured",
            label: "Featured",
            description: "Featured APPS description",
            sort: '{"attributes.featured":-1}',
            query: '{"status.value":"approved","attributes.featured":"yes"}',
            checked: false
          },
          {
            id: "newest",
            label: "Newest",
            description: "Newest apps description",
            sort: '{"created":-1}',
            query: '{"status.value":"approved"}',
            checked: false
          },
          {
            id: "popular",
            label: "Popular",
            description: "Popular apps description",
            sort: '{"statistics.views.90day":-1}',
            query: '{"status.value":"approved"}',
            checked: false
          }
        ]
      },
      {
        id: "categories",
        name: "Categories",
        description: "",
        values: [
          {
            id: "analytics",
            label: "Analytics",
            description: "Analytics apps description",
            query:
              '{"status.value":"approved","customData.categories":"Analytics"}',
            sort: "",
            checked: false
          },
          {
            id: "communication",
            label: "Communication",
            description: "Communication apps description",
            query:
              '{"status.value":"approved","customData.categories":"Communication"}',
            sort: "",
            checked: false
          },
          {
            id: "customer-support",
            label: "Customer Support",
            query:
              '{"status.value":"approved","customData.categories":"Customer Support"}',
            description: "",
            sort: "",
            checked: false
          },
          {
            id: "file-management",
            label: "File Management",
            query:
              '{"status.value":"approved","customData.categories":"File Management"}',
            description: "",
            sort: "",
            checked: false
          },
          {
            id: "productivity",
            label: "Productivity",
            query:
              '{"status.value":"approved","customData.categories":"Productivity"}',
            description: "",
            sort: "",
            checked: false
          },
          {
            id: "developer-tools",
            label: "Developer Tools",
            query:
              '{"status.value":"approved","customData.categories":"Developer Tools"}',
            description: "",
            sort: "",
            checked: false
          },
          {
            id: "testtest",
            label: "Test&Test",
            query:
              '{"status.value":"approved","customData.categories":"Test&Test"}',
            description: "",
            sort: "",
            checked: false
          }
        ]
      },
      {
        id: "ds",
        name: "Ds",
        description: "",
        values: []
      }
    ];
    this.getCategoriesToExplore(list);
    this.getSidebarFilters(list);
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
    this.cmsService
      .getContentByPaths({
        pageInfoTitle: "big-hero.title",
        pageInfoSubtext: "big-hero.subtext",
        bottomCalloutHeader: "content-callout.title",
        bottomCalloutImageURL: "content-callout.image",
        bottomCalloutDescription: "content-callout.body",
        bottomCalloutButtonText: "content-callout.button.text",
        bottomCalloutButtonLocation: "content-callout.button.location"
      })
      .subscribe((content: any) => (this.cmsData = content as CMSData));
  }
}
