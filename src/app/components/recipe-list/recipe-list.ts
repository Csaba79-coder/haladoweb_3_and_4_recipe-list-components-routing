import { Component, inject, OnInit, signal } from '@angular/core';
import { RecipeService } from '../../services/recipe.service';
import { forkJoin, Observable, take } from 'rxjs';
import { Recipe } from '../../model/recipe.model';
import { CommonModule } from '@angular/common';
import { RecipeCard } from '../recipe-card/recipe-card';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { RecipeSearchPipe } from '../../recipe-search-pipe';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-recipe-list',
  imports: [
    CommonModule,
    RecipeCard,
    MatGridListModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    RecipeSearchPipe,
    ReactiveFormsModule,
  ],
  providers: [RecipeService],
  templateUrl: './recipe-list.html',
  styleUrl: './recipe-list.css',
})
export class RecipeList implements OnInit {
  private readonly formBuilder = inject(FormBuilder);
  private readonly recipeService = inject(RecipeService);
  private readonly router = inject(Router);

  ngOnInit(): void {
    this.recipes$ = this.recipeService.getRecipes();
    this.recipes$.subscribe((recipes) => this.recipes.set(recipes)); // angular HTTP observables automatically unsubscribe
  }

  recipes$!: Observable<Recipe[]>;
  recipes = signal<Recipe[]>([]);
  selectedRecipes = signal<number[]>([]);

  searchControl = this.formBuilder.control<string>('');

  get searchString() {
    return this.searchControl.value;
  }

  onCreate() {
    this.router.navigateByUrl('/recipes/create');
  }

  onSelect(recipeId: number) {
    if (this.selectedRecipes().includes(recipeId)) {
      this.selectedRecipes.set(this.selectedRecipes().filter((id) => id !== recipeId));
    } else {
      this.selectedRecipes.set([...this.selectedRecipes(), recipeId]);
    }
  }

  onDeleteMany() {
    forkJoin(this.selectedRecipes().map((recipeId) => this.recipeService.deleteRecipe(recipeId)))
      .pipe(take(1))
      .subscribe(() => {
        alert('Successfully deleted!');
        this.recipes$ = this.recipeService.getRecipes();
      });

    this.selectedRecipes.set([]);
  }
}
