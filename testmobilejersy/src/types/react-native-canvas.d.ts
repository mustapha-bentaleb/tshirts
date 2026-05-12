declare module 'react-native-canvas' {
  import * as React from 'react';

  export class Image {
    constructor(canvas?: any);
    src: string;
    width?: number;
    height?: number;
    addEventListener(event: string, handler: (...args: any[]) => void): void;
  }

  export type CanvasProps = {
    onContext2D?: (ctx: any) => void;
    style?: any;
  } & Record<string, any>;

  export default class Canvas extends React.Component<CanvasProps> {
    width: number;
    height: number;
    getContext(type: '2d'): any;
    toDataURL(type?: string): Promise<string>;
  }
}