import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConversationService, Conversation } from '../../shared/services/conversation.service';
import { DeviceService } from '../../shared/services/device.service';

@Component({
    selector: 'app-sidebar',
    imports: [CommonModule],
    templateUrl: './sidebar.component.html',
    styleUrls: ['./sidebar.component.scss'],
})
export class SidebarComponent {
    private conversationService = inject(ConversationService);
    device = inject(DeviceService);

    conversations = this.conversationService.conversations;
    currentConversation = this.conversationService.currentConversation;

    createNewChat(): void {
        const newConversation: Conversation = {
            id: crypto.randomUUID(),
            title: 'New Chat',
            messages: [],
            createdAt: Date.now(),
        };
        this.conversationService.addConversation(newConversation);
        if (this.device.isMobile()) {
            this.device.opened.set(false);
        }
    }

    selectConversation(id: string): void {
        this.conversationService.setCurrentConversation(id);
        if (this.device.isMobile()) {
            this.device.opened.set(false);
        }
    }

    deleteConversation(event: Event, id: string): void {
        event.stopPropagation(); // Prevent the click to select the conversation
        this.conversationService.deleteConversation(id);
    }

    closeMenu(): void {
        this.device.opened.set(false);
    }
}
