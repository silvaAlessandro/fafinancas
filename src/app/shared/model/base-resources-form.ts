import { OnInit, AfterContentChecked, Injector, Component } from '@angular/core';
import { FormBuilder, Validators, FormGroup } from '@angular/forms'
import { BaseResourcesModel } from './base-resources-model';
import { BaseresourceService } from '../service/baseresource.service';
import { ActivatedRoute, Router } from '@angular/router';

import { switchMap } from 'rxjs/operators';

import toastr from 'toastr';

@Component({
  template: ''
})
export abstract class BaseResourcesForm<T extends BaseResourcesModel> implements OnInit, AfterContentChecked {

  currentAction!: string;
  resourceForm!: FormGroup;
  pageTitle!: string;
  serverErrorMessages: string[] = null;
  submittingForm: boolean = false;

  protected route: ActivatedRoute;
  protected router: Router;
  protected formBuilder: FormBuilder;

  constructor(
    protected inject: Injector,
    public resource: T,
    protected baseResourceService: BaseresourceService<T>,
    protected jsonDataToResourceFn: (jsonData: any) => T
  ) {
    this.route = this.inject.get(ActivatedRoute);
    this.router = this.inject.get(Router);
    this.formBuilder = this.inject.get(FormBuilder);
  }

  ngOnInit(): void {
    this.setCurrentAction();
    this.buildResourceForm();
    this.loadResource();
  }

  submitForm() {
    this.submittingForm = true;
    if (this.currentAction == 'new') {
      this.createResource();
    }
    else {
      this.updateResource();
    }
  }

  ngAfterContentChecked() {
    this.setPageTitle();
  }

  //protected METHODS
  protected setCurrentAction() {
    if (this.route.snapshot.url[0].path == 'new') {
      this.currentAction = 'new';
    }
    else {
      this.currentAction = 'edit';
    }
  }

  protected loadResource() {
    if (this.currentAction == 'edit') {
      this.route.paramMap.pipe(
        switchMap(params => this.baseResourceService.getById(+ params.get("id")))
      )
        .subscribe(
          (resource) => {
            this.resource = resource;
            console.log(resource);
            console.log(this.resource);
            this.resourceForm.patchValue(this.resource); //binds loaded resource para o resourceform
          },
        ),
        (error) => alert('Ocorreu error no loadResource');
    }
  }


  protected setPageTitle() {
    if (this.currentAction == 'new') {
      this.pageTitle = this.creationPageTitle();
    }
    else {
      this.pageTitle = this.editionPageTitle();
    }
  }

  protected creationPageTitle(): string {
    return 'novo';
  }

  protected editionPageTitle(): string {
    return 'edit';
  }

  protected createResource() {
    const resource: T = this.jsonDataToResourceFn(this.resourceForm.value);
    this.baseResourceService.create(resource)
      .subscribe(
        resource => this.actionsForSuccess(resource),
        error => this.actionsForError(error)
      )
  }

  protected updateResource() {
    const resource: T = this.jsonDataToResourceFn(this.resourceForm.value);
    this.baseResourceService.update(resource)
      .subscribe(
        resource => this.actionsForSuccess(resource),
        error => this.actionsForError(error)
      );
  }

  protected actionsForSuccess(resource: T) {
    toastr.success('Solicitação processada com sucesso');

    // redirecionamento na acao de sucesso;
    const baseComponentPath: string = this.route.snapshot.parent.url[0].path;
    this.router.navigateByUrl(baseComponentPath, { skipLocationChange: true }).then(
      () => this.router.navigate([baseComponentPath, resource.id, 'edit'])
    );
  }

  protected actionsForError(error: any) {
    toastr.error('Error ao processar a informação');
    this.submittingForm = false;

    if (error.status === 422) {
      this.serverErrorMessages = JSON.parse(error._body).erros;
    }
    else {
      this.serverErrorMessages = ['Error ao processar a mensagem, favor tente mais tarde!'];
    }
  }

  protected abstract buildResourceForm(): void;

}
