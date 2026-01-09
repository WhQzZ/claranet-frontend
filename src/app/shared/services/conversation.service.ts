import { Injectable, signal, computed } from '@angular/core';

export interface Message {
    role: 'user' | 'assistant';
    content: string;
    usage?: {
        prompt_tokens: number;
        completion_tokens: number;
        total_tokens: number;
    };
    latency?: number;
}

export interface Conversation {
    id: string;
    title: string;
    messages: Message[];
    createdAt: number;
}

@Injectable({ providedIn: 'root' })
export class ConversationService {
    private readonly STORAGE_KEY = 'chat_history';
    private conversationsSignal = signal<Conversation[]>([]);
    private currentConversationIdSignal = signal<string | null>(null);

    conversations = computed(() => this.conversationsSignal());
    currentConversation = computed(() => this.conversationsSignal().find((c) => c.id === this.currentConversationIdSignal()) || null);

    constructor() {
        this.loadConversations();
    }

    private loadConversations(): void {
        const stored = localStorage.getItem(this.STORAGE_KEY);
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                this.conversationsSignal.set(parsed);
            } catch (e) {
                this.conversationsSignal.set([]);
            }
        }
    }

    private saveConversations(): void {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.conversationsSignal()));
    }

    getConversations(): Conversation[] {
        return this.conversationsSignal();
    }

    addConversation(conversation: Conversation): void {
        this.conversationsSignal.update((conversations) => [conversation, ...conversations]);
        this.saveConversations();
        this.setCurrentConversation(conversation.id);
    }

    deleteConversation(id: string): void {
        this.conversationsSignal.update((conversations) => conversations.filter((c) => c.id !== id));
        this.saveConversations();
        if (this.currentConversationIdSignal() === id) {
            this.currentConversationIdSignal.set(null);
        }
    }

    setCurrentConversation(id: string | null): void {
        this.currentConversationIdSignal.set(id);
    }

    updateConversation(id: string, messages: Message[]): void {
        this.conversationsSignal.update((conversations) => conversations.map((c) => (c.id === id ? { ...c, messages } : c)));
        this.saveConversations();
    }

    updateTitle(id: string, title: string): void {
        this.conversationsSignal.update((conversations) => conversations.map((c) => (c.id === id ? { ...c, title } : c)));
        this.saveConversations();
    }
}
