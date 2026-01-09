import { Component, inject, signal, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../shared/services/api.service';
import { ConversationService, Message } from '../../shared/services/conversation.service';
import { ToasterService } from '../../shared/components/toaster/toaster.service';
import { DropdownModule } from '../../shared/modules/_index';

@Component({
    selector: 'app-playground',
    standalone: true,
    imports: [CommonModule, FormsModule, ReactiveFormsModule, DropdownModule],
    templateUrl: './playground.component.html',
    styleUrl: './playground.component.scss',
})
export class PlaygroundComponent implements AfterViewChecked {
    private api = inject(ApiService);
    private conversationService = inject(ConversationService);
    private toasterService = inject(ToasterService);

    @ViewChild('scrollContainer') private scrollContainer!: ElementRef;

    form = new FormGroup({
        prompt: new FormControl('', [Validators.required]),
    });

    loading = signal(false);
    currentConversation = this.conversationService.currentConversation;
    temperature = signal(0.7);
    maxTokens = signal(200);
    responseFormat = signal<'json' | 'text'>('text');

    // Auto-scroll to bottom
    ngAfterViewChecked() {
        this.scrollToBottom();
    }

    private scrollToBottom(): void {
        try {
            this.scrollContainer.nativeElement.scrollTop = this.scrollContainer.nativeElement.scrollHeight;
        } catch (err) { }
    }

    submit(): void {
        if (this.form.invalid || this.loading()) return;

        const prompt = this.form.value.prompt?.trim();
        if (!prompt) return;

        // Reset form
        this.form.reset();
        this.loading.set(true);

        // Create conversation if doesn't exist
        if (!this.currentConversation()) {
            this.conversationService.addConversation({
                id: crypto.randomUUID(),
                title: prompt.substring(0, 30) + (prompt.length > 30 ? '...' : ''),
                messages: [],
                createdAt: Date.now(),
            });
        }

        // Update conversation title if it's empty
        if (this.currentConversation()?.title === 'New Chat') {
            this.conversationService.updateTitle(this.currentConversation()!.id, prompt.substring(0, 30) + (prompt.length > 30 ? '...' : ''));
        }

        const currentConv = this.currentConversation();
        if (!currentConv) return;

        // Save user message
        const userMsg: Message = { role: 'user', content: prompt };
        const updatedMessages = [...currentConv.messages, userMsg];
        this.conversationService.updateConversation(currentConv.id, updatedMessages);

        // Send to API
        this.api.sendPrompt({
            prompt: prompt,
            temperature: this.temperature(),
            max_tokens: this.maxTokens() > 4096 ? 4096 : this.maxTokens(),
            response_format: this.responseFormat(),
        }).subscribe({
            next: (res) => {
                const assistantMsg: Message = { role: 'assistant', content: res.response, usage: res.usage, latency: res.latency };
                this.conversationService.updateConversation(currentConv.id, [...updatedMessages, assistantMsg]);
                this.loading.set(false);
            },
            error: (err) => {
                const errorMsg: Message = { role: 'assistant', content: 'Error: ' + (err.error?.message || 'Failed to get response') };
                this.toasterService.showToast({
                    type: 'error',
                    title: errorMsg.content,
                });
                this.conversationService.updateConversation(currentConv.id, [...updatedMessages, errorMsg]);
                this.loading.set(false);
            },
        });
    }

    onChange(event: Event): void {
        const value = (event.target as HTMLSelectElement).value as 'json' | 'text';
        this.responseFormat.set(value);
    }
}
