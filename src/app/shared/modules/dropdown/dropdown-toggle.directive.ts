import { Directive, HostBinding, HostListener } from '@angular/core';
import { DropdownDirective } from './dropdown.directive';

@Directive({ selector: '[appDropdownToggle]' })
export class DropdownToggleDirective {
    constructor(private dropdown: DropdownDirective) { }

    @HostBinding('class.dropdown-open')
    get isOpen(): boolean {
        return this.dropdown.open();
    }

    @HostListener('click', ['$event'])
    onClick(event: Event): void {
        event.stopPropagation();
        this.dropdown.toggle();
    }
}
