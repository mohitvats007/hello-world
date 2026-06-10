import { Directive, TemplateRef, ViewContainerRef, Input } from '@angular/core';
import { isGeneratedFile } from '@angular/compiler/src/aot/util';

@Directive({
  selector: '[myIf]'
})
export class StrDirective {

  constructor(private temp:TemplateRef<any>, private view:ViewContainerRef) { }

  @Input() set myIf(shoudAdd){

    if(shoudAdd)
    {
      this.view.createEmbeddedView(this.temp)
    }
    else
    {
      this.view.clear()
    }
  }

}
