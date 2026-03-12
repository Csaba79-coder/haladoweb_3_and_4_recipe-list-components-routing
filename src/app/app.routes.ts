import { Routes } from '@angular/router';
import { RecipeList } from './components/recipe-list/recipe-list';
import { CreateRecipe } from './components/create-recipe/create-recipe';
import { Home } from './components/home/home';
import { authGuard } from './guards/auth-guard';
import { Login } from './components/login/login';
import { recipesGuard } from './guards/recipes-guard';
import { RecipeLayout } from './components/recipe-layout/recipe-layout';
import { recipeEditGuard } from './guards/recipe-edit-guard';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    canActivate: [authGuard],
  },
  //we can group routes, in this example /recipes will navigate to recipe list and /recipes/create will navigate to create recipe component
  {
    path: 'recipes',
    component: RecipeLayout,
    //we can set guards to routes like this
    canActivate: [authGuard],
    canActivateChild: [recipesGuard],
    children: [
      {
        path: '',
        component: RecipeList,
      },
      {
        path: 'create',
        component: CreateRecipe,
        canDeactivate: [recipeEditGuard],
      },
    ],
  },
  {
    path: 'login',
    component: Login,
  },
  {
    //we can define fallback routes, ** means any non specified path
    path: '**',
    redirectTo: '',
  },
];
