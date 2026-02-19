import { Pipe, PipeTransform } from '@angular/core';
import { marked } from 'marked';

@Pipe({name: 'markdown'})
export class MarkdownPipe implements PipeTransform {
  transform(content: string): Promise<string> {
    const result: any = marked(content);
    if (result instanceof Promise) {
      return result;
    }
    return Promise.resolve(result as string);
  }
}
