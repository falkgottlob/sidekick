import {
  HttpErrorResponse,
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest
} from "@angular/common/http";
import { Injectable } from "@angular/core";
import { OcErrorService } from "@openchannel/angular-common-components";
import { ToastrService } from "ngx-toastr";
import { Observable, throwError } from "rxjs";
import { catchError } from "rxjs/operators";

@Injectable()
export class HttpErrorInterceptor implements HttpInterceptor {
  constructor(
    private errorService: OcErrorService,
    private toasterService: ToastrService
  ) {}

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    const errorHeader = request.headers.get("x-handle-error");
    const notHandledErrors = errorHeader
      ? errorHeader.split(",").map(Number)
      : [];

    return next
      .handle(
        request.clone({
          headers: request.headers.delete("x-handle-error")
        })
      )
      .pipe(
        catchError((response: HttpErrorResponse) => {
          if (response.error && response.error["validation-errors"]) {
            this.handleValidationError(response.error["validation-errors"]);
          } else if (
            response?.error?.errors?.length >= 1 &&
            response?.error?.errors[0]?.field
          ) {
            this.handleValidationError(response.error.errors);
          } else if (this.isCsrfError(response)) {
            return throwError(response);
          } else {
            if (!notHandledErrors.includes(response.status)) {
              this.handleError(response);
            }
          }
          return throwError(response);
        })
      );
  }

  private handleValidationError(validationErrorList: any[]) {
    if (validationErrorList[0].field) {
      this.errorService.setServerErrorList(validationErrorList);
    }
  }

  private handleError(error: any) {
    let errorMessage: string;
    if (error.error instanceof ErrorEvent) {
      // client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else if (error.error?.message) {
      // server-side error
      errorMessage = `Error Code: ${error.error.status}\nMessage: ${error.error.message}`;
    } else if (error.status === 403) {
      errorMessage = `Error Code: ${error.status}\nYou are not authorized to perform this action`;
    } else {
      // server-side error
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }
    this.toasterService.error(errorMessage);
  }

  private isCsrfError(error: HttpErrorResponse): boolean {
    return (
      error?.status === 403 && error?.error?.toLowerCase()?.includes("csrf")
    );
  }
}
