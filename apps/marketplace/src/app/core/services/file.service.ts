import { HttpResponse, HttpUploadProgressEvent } from "@angular/common/http";
import { Injectable } from "@angular/core";
import {
  FileUploaderService,
  FileDetails
} from "@openchannel/angular-common-components";
import { FileUploadDownloadService } from "@openchannel/angular-common-services";
import { Observable } from "rxjs";

@Injectable()
export class FileService extends FileUploaderService {
  constructor(private fileUploaderService: FileUploadDownloadService) {
    super();
  }

  fileUploadRequest(
    file: FormData,
    isPrivate: boolean,
    hash?: string[]
  ): Observable<HttpResponse<FileDetails> | HttpUploadProgressEvent> {
    return this.fileUploaderService.uploadToOpenChannel(file, isPrivate, hash);
  }

  fileDetailsRequest(fileId: string): Observable<FileDetails> {
    return this.fileUploaderService.downloadFileDetails(fileId);
  }
}
