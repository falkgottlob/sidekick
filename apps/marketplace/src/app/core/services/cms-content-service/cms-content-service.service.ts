import { Injectable } from "@angular/core";
import { environment } from "@env";
import {
  CMSSiteContentService,
  SiteContentService
} from "@openchannel/angular-common-services";
import { of } from "rxjs";
import { Observable } from "rxjs/internal/Observable";
import { map } from "rxjs/operators";

// @ts-ignore
import defaultCMSData from "../../../../../_defaultContent.json";

@Injectable({
  providedIn: "root"
})
export class CmsContentService extends CMSSiteContentService {
  readonly defaultCmsType = "site";
  constructor(private siteContentService: SiteContentService) {
    super();
    super.initContent();
  }

  /**
   * Getting content from openchannel API.
   */
  // eslint-disable-next-line @typescript-eslint/naming-convention
  getContentFromAPI(): Observable<any> {
    if (environment.enableCMS) {
      return this.siteContentService
        .getAllContent(1, 1, null, `{'type':'${this.defaultCmsType}'}`)
        .pipe(map(r => r.list[0]?.customData));
    } else {
      return of();
    }
  }

  getContentDefault(): any {
    return defaultCMSData;
  }
}
