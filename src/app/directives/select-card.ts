import { Directive, HostListener, output } from '@angular/core';

//we can define our custom directives to work with the DOM of the directive's element
@Directive({
  selector: '[appSelectCard]',
})
export class SelectCard {
  selectAction = output();

  //here we select a card by double clicking on it
  @HostListener('dblclick')
  onDoubleClick() {
    this.selectAction.emit();
  }
}
