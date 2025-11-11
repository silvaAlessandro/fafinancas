import { Injectable, Injector } from "@angular/core";
import { BaseresourceService } from "src/app/shared/service/baseresource.service";
import { environment } from "src/environments/environment";
import { Home } from "./home.model";

@Injectable({
    providedIn: 'root'
})
export class HomeService extends BaseresourceService<Home>  {

    constructor(protected injector: Injector) {
        super(injector, environment.url + 'home', Home.fromJson);
      }
}
