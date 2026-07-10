import { Injectable, signal } from '@angular/core';
import { AssetDefinition } from '../models/AssetDefinition';

@Injectable({
  providedIn: 'root'
})
export class AssetLibraryService {

  private readonly assets = signal<AssetDefinition[]>([]);

  loadAssets(assets: AssetDefinition[]): void {
    this.assets.set(assets);
  }

  getAssets(): AssetDefinition[] {
    return this.assets();
  }

  clear(): void {
    this.assets.set([]);
  }

}