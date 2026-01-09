import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface ChatRequest {
    prompt: string;
    temperature?: number;
    max_tokens?: number;
    response_format?: 'text' | 'json';
}

export interface ChatResponse {
    response: string;
    usage: any;
    latency: number;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
    constructor(private http: HttpClient) { }

    sendPrompt(data: ChatRequest): Observable<ChatResponse> {
        return this.http.post<ChatResponse>(environment.apiUrl, data);
    }
}
