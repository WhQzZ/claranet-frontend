import { Directive, TemplateRef, ViewContainerRef, inject, EffectRef, effect, OnDestroy, Input } from '@angular/core';
import { DropdownDirective } from './dropdown.directive';

@Directive({
    selector: '[appDropdownMenu]',
    standalone: true
})
export class DropdownMenuDirective implements OnDestroy {
    private dropdown = inject(DropdownDirective);
    private vcr = inject(ViewContainerRef);
    private templateRef = inject(TemplateRef<any>);
    private effectRef: EffectRef;
    private viewCreated = false;

    @Input('appDropdownMenu') menu!: any;
    @Input('appDropdownMenuPosition') position: 'top' | 'bottom' | 'left' | 'right' = 'bottom';
    @Input('appDropdownMenuPadding') padding: number = 4;

    constructor() {
        this.effectRef = effect(() => {
            if (this.dropdown.open()) {
                if (!this.viewCreated) {
                    this.vcr.createEmbeddedView(this.templateRef);
                    this.viewCreated = true;
                    setTimeout(() => this.positionMenu(), 0);
                }
            } else {
                this.vcr.clear();
                this.viewCreated = false;
            }
        });
    }

    ngOnDestroy(): void {
        this.effectRef?.destroy();
    }

    private positionMenu(): void {
        const viewRef = this.vcr.get(0) as any;
        if (!viewRef || !viewRef.rootNodes?.length) return;
        const menuEl = viewRef.rootNodes[0] as HTMLElement;
        const host = (this.vcr.element.nativeElement.parentElement as HTMLElement);
        if (!menuEl || !host) return;

        if (this.position === 'bottom') {
            menuEl.style.top = (host.offsetHeight + this.padding) + 'px';
            menuEl.style.right = '0';
            menuEl.style.width = menuEl.offsetWidth + 'px';
        } else if (this.position === 'top') {
            menuEl.style.bottom = (host.offsetHeight + this.padding) + 'px';
            menuEl.style.right = '0';
            menuEl.style.width = menuEl.offsetWidth + 'px';
        } else if (this.position === 'left') {
            menuEl.style.top = '0';
            menuEl.style.right = (this.padding + host.offsetWidth) + 'px';;
            menuEl.style.width = menuEl.offsetWidth + 'px';
        } else if (this.position === 'right') {
            menuEl.style.bottom = this.padding + 'px';
            menuEl.style.left = (this.padding + host.offsetWidth) + 'px';
            menuEl.style.width = menuEl.offsetWidth + 'px';
        }
    }
}
