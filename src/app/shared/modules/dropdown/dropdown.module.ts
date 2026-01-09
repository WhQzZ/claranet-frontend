import { NgModule } from '@angular/core';
import { DropdownDirective } from './dropdown.directive';
import { DropdownToggleDirective } from './dropdown-toggle.directive';
import { DropdownMenuDirective } from './dropdown-menu.directive';

@NgModule({
    imports: [
        DropdownDirective,
        DropdownToggleDirective,
        DropdownMenuDirective,
    ],
    exports: [
        DropdownDirective,
        DropdownToggleDirective,
        DropdownMenuDirective,
    ],
})
export class DropdownModule { }
