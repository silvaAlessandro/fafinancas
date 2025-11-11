import { Component, OnInit } from '@angular/core';
import { BaseResourcesModel } from './base-resources-model';
import { BaseresourceService } from '../service/baseresource.service';
import toastr from 'toastr';

@Component({
  template: ''
})
export abstract class BaseResourcesList<T extends BaseResourcesModel> implements OnInit {

    resources: T[] = [];

    constructor(private baseResourceService: BaseresourceService<T>){}

    ngOnInit() {
        this.baseResourceService.getAll()
            .subscribe(
                (resources) => {
                    this.resources = resources.sort((a, b) => b.id - a.id),
                    toastr.success('Dados recuparados com sucesso!');
                },
                // tslint:disable-next-line: semicolon
                (error) => {toastr.error('Ocorreu error no loadResource.')}
            );
    }

    deleteResource(resource: T)
    {
        const mustDelete = confirm('Deseja realmente excluir o item');
        if(mustDelete)
        {

            this.baseResourceService.delete(resource.id)
            .subscribe(
                (response: any)=>
                    {
                        toastr.success('Categoria removida com sucesso');
                        this.resources = [];
                        this.ngOnInit();
                    },
                () => alert('Error ao tentar excluir')
            )
        }
    }
}
