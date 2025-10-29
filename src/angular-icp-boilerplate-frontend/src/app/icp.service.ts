// src/app/services/icp.service.ts
import { Injectable } from '@angular/core';
import { Actor, HttpAgent } from '@dfinity/agent';
import { idlFactory } from '../../../declarations/angular-icp-boilerplate-backend/angular-icp-boilerplate-backend.did.js';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class IcpService {
  private actor: any;

  constructor() {
    const host = environment.icp.host;
    const canisterId = environment.icp.canisterId;

    const agent = HttpAgent.createSync({ host });

    // fetchRootKey tylko w dev (pozwala na self-signed certs w lokalnym emulu)
    if (!environment.production) {
      agent.fetchRootKey().catch(err => {
        console.warn("⚠️ Warning: Local development - certificate verification disabled.", err);
      });
    }

    this.actor = Actor.createActor(idlFactory, {
      agent,
      canisterId
    });
  }

  async greet(name: string): Promise<string> {
    return await this.actor.greet(name);
  }
}
