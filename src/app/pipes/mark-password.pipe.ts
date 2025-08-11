import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'markPassword'
})
export class MarkPasswordPipe implements PipeTransform {

  transform(pass:string): string {

    const size= pass.length;
    let maskedPassword = ''

    for (let i = 0; i < size; i++) {
      maskedPassword=maskedPassword + "*"
    }

    return maskedPassword
  }

}
