import { Injectable, Injector } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { BaseResourcesModel } from '../model/base-resources-model';

@Injectable({
  providedIn: 'root'
})
export abstract class BaseresourceService<T extends BaseResourcesModel> {

  private http: HttpClient;

  constructor( protected injector: Injector,
               protected apiPath: string,
               protected jsonDataToResourceFn: (jsonData: any) => T) {
      this.http = injector.get(HttpClient);
  }

  getAll(): Observable<T[]>
  {

    return this.http.get(this.apiPath).pipe(
      map(this.jsonDataToResources.bind(this)),
      catchError(this.handlerError)
    )
  }

  update(resource: T): Observable<T>
  {
    return this.http.put(this.apiPath, resource).pipe(
      map(() => resource),
      catchError(this.handlerError)
    )
  }

  delete(id: number): Observable<any>
  {
    const url = `${this.apiPath}?id=${id}`;
    return this.http.delete<T>(url).pipe(
      map(() => null),
      catchError(this.handlerError)
    )
  }

  getById(id: number): Observable<T>
  {
    const url = `${this.apiPath}/findByID?id=${id}`;
    return this.http.get(url).pipe(
      map(this.jsonDataToResource.bind(this)),
      catchError(this.handlerError)
    )
  }

  create(resource: T): Observable<T>
  {
    return this.http.post(this.apiPath, resource).pipe(
      map(this.jsonDataToResource.bind(this)),
      catchError(this.handlerError)
    );
  }

  //PROTECTED METHODS
  protected jsonDataToResources(jsonData: any[]): T[]
  {
    const resources: T[] = [];

    jsonData.forEach(element => resources.push(this.jsonDataToResourceFn(element)));

    return resources;
  }

  protected jsonDataToResource(jsonData: any): T
  {
    return this.jsonDataToResourceFn(jsonData);
  }

  protected handlerError(error: any): Observable<any>
  {
    return throwError(error);
  }
}
