import { Directive, input, ElementRef, HostListener, inject } from '@angular/core';

@Directive({
  selector: '[appHoverColor]',
})
export class HoverColor {
  hoverColor = input.required<string>();
  private originalColor = '';
  private el = inject(ElementRef);
  
  @HostListener('mouseenter') onMouseEnter() {
    this.originalColor = this.el.nativeElement.style.color;
    this.el.nativeElement.style.color = this.hoverColor();
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.el.nativeElement.style.color = this.originalColor;
  }
}
