import { Component, OnDestroy, OnInit } from '@angular/core';
import { ProductsService } from '../../../shared/services/Products/products.service';
import { IProduct } from '../../../core/interfaces/iproduct.interface';
import { CategoriesSliderComponent } from "../../../shared/components/categories-slider/categories-slider.component";
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { RouterLink } from '@angular/router';
import { CategeoriesService } from '../../../shared/services/Catageories/categories.service';
import { ICategory } from '../../../core/interfaces/icategory.interface';
import { Subscription } from 'rxjs';
import { MainSliderComponent } from '../../../shared/components/main-slider/main-slider.component';

@Component({
  selector: 'app-home',
  imports: [CategoriesSliderComponent,CarouselModule,RouterLink,MainSliderComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit  {


mainSliderObject: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    autoplay:true,
    dots: true,
    navSpeed: 700,
    navText: ['', ''],
    responsive: {
      0: {
        items: 1
      },
   
    },
    nav: true
  }

 CategoriesSliderObject: OwlOptions = {
    loop: true,
    mouseDrag: false,
    touchDrag: false,
    pullDrag: false,
    dots: false,
    navSpeed: 700,
    navText: ['', ''],
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 2
      },
      740: {
        items: 3
      },
      940: {
        items: 4
      }
    },
    nav: true
  }
  categoriesData!: ICategory[];
  productsData!: IProduct[] 
  productsSub!: Subscription

  constructor(private _ProductsService:ProductsService,private  _CategeoriesService:CategeoriesService){}
  products!:IProduct[]


  ngOnInit(): void {
    this._ProductsService.getAllProducts().subscribe({
      next:(res)=>{
        this.products = res.data
        console.log(this.products);
        
      },
      error:(err)=>{
        console.log(err);
        
      }
    })
  }

}
