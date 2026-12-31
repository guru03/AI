import { Component } from '@angular/core';
import { MarkdownComponent } from 'ngx-markdown';

@Component({
  imports: [MarkdownComponent],
  selector: 'ai-rag-component',
  styleUrl: './rag-component.css',
  templateUrl: './rag-component.html',
})
export class RAGComponent { }
