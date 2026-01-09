import { Injectable, signal, computed } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class DeviceService {
    private readonly MOBILE_BREAKPOINT = 768;
    private width = signal(window.innerWidth);

    readonly isMobile = computed(() => {
        return this.width() <= this.MOBILE_BREAKPOINT || this.isMobileUserAgent();
    });


    opened = signal(false);
    menuIsOpen = computed(() => this.opened());

    constructor() {
        window.addEventListener('resize', () => {
            this.width.set(window.innerWidth);
        });
    }

    private isMobileUserAgent(): boolean {
        return /android|iphone|ipad|ipod|mobile/i.test(navigator.userAgent);
    }
}
