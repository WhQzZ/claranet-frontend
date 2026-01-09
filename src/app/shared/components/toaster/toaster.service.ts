import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface ToastData {
    type: 'success' | 'error' | 'warning' | 'info';
    title: string;
    message?: string;
    duration?: number;
}

@Injectable({ providedIn: 'root' })
export class ToasterService {
    private toastSubject = new BehaviorSubject<ToastData | null>(null);
    toast$ = this.toastSubject.asObservable();

    showToast(toast: ToastData): void {
        this.toastSubject.next(toast);
    }

    clearToast(): void {
        this.toastSubject.next(null);
    }
}
