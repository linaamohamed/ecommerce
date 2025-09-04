import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment.development';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CategeoriesService {
    private readonly _HttpClient =inject(HttpClient);

 getAllCategories():Observable<any>{
  return this._HttpClient.get( `${environment.baseURL}/api/v1/categories`)
 }
}
