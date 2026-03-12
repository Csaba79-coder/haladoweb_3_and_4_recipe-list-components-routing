import { CanDeactivateFn } from '@angular/router';
import { Observable } from 'rxjs';

export interface CanLeaveComponent {
  canDeactivate: () => Observable<boolean> | Promise<boolean> | boolean;
}

//another guard type is canDeactivate, it's similar to canActive
//there the path is not important, we use it to ask the user if he/she really wants to navigate or not
export const recipeEditGuard: CanDeactivateFn<CanLeaveComponent> = (
  component,
  currentRoute,
  currentState,
  nextState
) => {
  return component.canDeactivate ? component.canDeactivate() : true;
};
