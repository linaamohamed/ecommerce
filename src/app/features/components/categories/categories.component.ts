import { Component, OnInit } from '@angular/core';
import { CategeoriesService } from '../../../shared/services/Catageories/categories.service';
import { ICategory } from '../../../core/interfaces/icategory.interface';

@Component({
  selector: 'app-categories',
  imports: [],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css'
})
export class CategoriesComponent implements OnInit {

  constructor(private _CategeoriesService:CategeoriesService) { }
allCategories!:ICategory[]

  ngOnInit(): void {
    this._CategeoriesService.getAllCategories().subscribe({
      next: (res) => {
        this.allCategories=res.data
        console.log(res.data);
      },
      error: (err) => {
        console.log(err);
      }
    });
  }
}