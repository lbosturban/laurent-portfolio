import { Pipe, PipeTransform } from '@angular/core';

interface TextSegment {
  text: string;
  isMarker: boolean;
}

@Pipe({
  name: 'splitMarker',
  standalone: true,
})
export class SplitMarkerPipe implements PipeTransform {
  transform(value: string | null | undefined, marker: string): TextSegment[] {
    if (!value) {
      return [];
    }
    if (!marker || !value.includes(marker)) {
      return [{ text: value, isMarker: false }];
    }
    return value.split(marker).flatMap((part, index, parts): TextSegment[] => {
      const segments: TextSegment[] = [];
      if (part) {
        segments.push({ text: part, isMarker: false });
      }
      if (index < parts.length - 1) {
        segments.push({ text: marker, isMarker: true });
      }
      return segments;
    });
  }
}
