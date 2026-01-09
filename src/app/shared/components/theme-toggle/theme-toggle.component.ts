import { Component, inject } from "@angular/core";
import { ThemeService } from "../../services/theme.service";

@Component({
    selector: 'app-theme-toggle',
    template: `
        <button class="btn btn-sm btn-info" (click)="theme.toggle()">
            @if (theme.theme() === 'dark') {
                <i class="fa-regular fa-moon"></i> Dark
            } @else {
                <i class="fa-regular fa-sun"></i> Light
            }
        </button>
    `,
})
export class ThemeToggleComponent {
    theme = inject(ThemeService);
}
