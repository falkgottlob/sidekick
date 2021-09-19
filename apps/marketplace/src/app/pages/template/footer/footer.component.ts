import { Component, OnInit } from "@angular/core";
import { CmsContentService } from "@core/services/cms-content-service/cms-content-service.service";
import { SocialLink } from "@openchannel/angular-common-components";

interface FooterColumn {
  label: string;
  location: string;
  items: FooterRow[];
}

interface FooterRow {
  label: string;
  location: string;
}

@Component({
  selector: "sidekick-footer",
  templateUrl: "./footer.component.html",
  styleUrls: ["./footer.component.scss"]
})
export class FooterComponent implements OnInit {
  socialLinks: SocialLink[] = [
    {
      link: "https://facebook.com",
      iconSrc: "assets/img/facebook-icon.svg",
      iconAlt: "facebook-icon"
    },
    {
      link: "https://twitter.com",
      iconSrc: "assets/img/twitter-icon.svg",
      iconAlt: "twitter-icon"
    }
  ];

  cmsData = {
    logoImageURL: "",
    columnsDFA: [] as FooterColumn[]
  };

  constructor(private cmsService: CmsContentService) {}

  ngOnInit(): void {
    this.initCMSData();
  }

  initCMSData(): void {
    const defaultFooter = {
      ...this.cmsService.getContentDefault()["default-footer"]
    };
    this.cmsData = {
      logoImageURL: defaultFooter.logo,
      columnsDFA: defaultFooter.menu.items
    };
  }
}
