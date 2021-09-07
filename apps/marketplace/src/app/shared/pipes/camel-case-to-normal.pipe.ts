import { Pipe, PipeTransform } from "@angular/core";
import S from "string";

@Pipe({
  name: "camelCaseToNormal"
})
export class CamelCaseToNormalPipe implements PipeTransform {
  transform(value: string): string {
    return S(value).humanize().s;
  }
}
