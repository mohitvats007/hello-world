import { Directive, ElementRef, Renderer, HostListener } from '@angular/core';

@Directive({
  selector: '[appAttr]'
})
export class AttrDirective {

  constructor(private er:ElementRef, private ren:Renderer) {

    this.er.nativeElement.style.color="red";
    this.ren.setElementStyle(this.er.nativeElement, 'background', 'pink')
   }

   @HostListener('mouseenter') onmouseenter()
   {
    this.ren.setElementStyle(this.er.nativeElement, 'fontSize', '50px')
   }
   @HostListener('mouseout') onmouseout()
   {
    this.ren.setElementStyle(this.er.nativeElement, 'fontSize', '16px')
   }

}
