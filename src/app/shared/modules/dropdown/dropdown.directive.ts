import { Directive, ElementRef, HostListener, inject, OnDestroy, signal } from '@angular/core';

@Directive({ selector: '[appDropdown]', exportAs: 'appDropdown' })
export class DropdownDirective implements OnDestroy {
    private el = inject(ElementRef);
    private static currentlyOpen: DropdownDirective | null = null;

    open = signal(false);

    @HostListener('document:click', ['$event'])
    onDocumentClick(event: Event) {
        if (!this.open()) return;
        const target = event.target as HTMLElement;
        if (this.el.nativeElement && !this.el.nativeElement.contains(target)) {
            this.hide();
        }
    }

    toggle(): void {
        if (!this.open()) {
            if (DropdownDirective.currentlyOpen && DropdownDirective.currentlyOpen !== this) {
                DropdownDirective.currentlyOpen.hide();
            }
            this.open.set(true);
            DropdownDirective.currentlyOpen = this;
        } else {
            this.hide();
        }
    }

    show(): void {
        if (DropdownDirective.currentlyOpen && DropdownDirective.currentlyOpen !== this) {
            DropdownDirective.currentlyOpen.hide();
        }
        this.open.set(true);
        DropdownDirective.currentlyOpen = this;
    }

    hide(): void {
        this.open.set(false);
        if (DropdownDirective.currentlyOpen === this) {
            DropdownDirective.currentlyOpen = null;
        }
    }

    ngOnDestroy(): void {
        if (DropdownDirective.currentlyOpen === this) {
            DropdownDirective.currentlyOpen = null;
        }
    }
}
