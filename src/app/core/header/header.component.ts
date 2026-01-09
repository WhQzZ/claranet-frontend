import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DeviceService } from '../../shared/services/device.service';
import { ThemeToggleComponent } from '../../shared/components/theme-toggle/theme-toggle.component';

@Component({
    selector: 'app-header',
    imports: [CommonModule, RouterModule, ThemeToggleComponent],
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.scss'],
})
export class HeaderComponent {
    device = inject(DeviceService);

    toggleMenu(): void {
        this.device.opened.set(true);
    }
}
