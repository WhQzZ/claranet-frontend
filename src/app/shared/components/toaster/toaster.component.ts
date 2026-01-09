import { CommonModule } from '@angular/common';
import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ToastData, ToasterService } from './toaster.service';
import { Subscription } from 'rxjs';

const DEFAULT_DURATION = 10;

@Component({
    selector: 'app-toaster',
    imports: [CommonModule],
    templateUrl: './toaster.component.html',
    styleUrl: './toaster.component.scss',
})
export class ToasterComponent implements OnInit, OnDestroy {
    toast: ToastData | null = null;
    isOpen = true;
    progress = 100;
    timeLeft = DEFAULT_DURATION;
    intervalId: any;

    private toastSub?: Subscription;

    @ViewChild('toaster') toasterEl!: ElementRef;
    @ViewChild('toasterContent') toasterContentEl!: ElementRef;
    @ViewChild('toasterFooter') toasterFooterEl!: ElementRef;

    constructor(private toasterService: ToasterService) {}

    ngOnInit(): void {
        this.handleToasts();
    }

    ngOnDestroy(): void {
        this.toastSub?.unsubscribe();
        clearInterval(this.intervalId);
    }

    private handleToasts(): void {
        this.toastSub = this.toasterService.toast$.subscribe((toast) => {
            if (toast) {
                this.toast = toast;
                this.startTimer(toast.duration ?? DEFAULT_DURATION);
            }
        });
    }

    private startTimer(duration: number) {
        clearInterval(this.intervalId);
        this.timeLeft = duration;
        this.progress = 100;

        const step = 100 / duration;

        this.intervalId = setInterval(() => {
            if (this.timeLeft <= 0) {
                this.close();
                return;
            }

            this.timeLeft--;
            this.progress -= step;
        }, 1000);
    }

    close(): void {
        clearInterval(this.intervalId);
        this.toast = null;
        this.toasterService.clearToast();
    }

    stopTimer(): void {
        clearInterval(this.intervalId);
        this.toasterFooterEl.nativeElement.style.display = 'none';
    }

    toggle(): void {
        this.isOpen = !this.isOpen;
        const el = this.toasterContentEl.nativeElement;

        if (this.isOpen) {
            el.style.maxHeight = el.scrollHeight + 'px';
            el.style.opacity = '1';
        } else {
            el.style.maxHeight = '0';
            el.style.opacity = '0';
        }
    }
}
