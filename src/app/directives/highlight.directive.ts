import { Directive, Renderer2,ElementRef, Input, HostListener } from '@angular/core';

@Directive({
  selector: '[appHighlight]'
})
export class HighlightDirective {
 @Input() highlightColor: string = 'yellow';
  constructor(private element: ElementRef,
    private renderer: Renderer2) { }
    
  // ngOnInit() {
  //   this.renderer.setStyle(this.element.nativeElement, 'backgroundColor', this.highlightColor);
  // }
  @HostListener('mouseenter')
  onMouseEnter()
  {
    this.renderer.setStyle(this.element.nativeElement, 'backgroundColor', this.highlightColor);
  }
  @HostListener('mouseleave')
  onMouseLeave()
  {
    this.renderer.removeStyle(this.element.nativeElement, 'backgroundColor');
  }

}
