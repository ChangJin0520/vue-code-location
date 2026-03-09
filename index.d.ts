import * as vueCodeLocationServer from './dist/server';
export { vueCodeLocationServer, };

export default class CodeLocationPlugin {
  htmlWebpackPlugin: any;
  constructor(htmlWebpackPlugin: any);
  apply(compiler: any): void;
}

export default function addLocationLoader(source: string): string;

export declare function devServerMiddleware(devServer: any): void;
