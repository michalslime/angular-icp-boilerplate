import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { IcpService } from './icp.service';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-root',
    imports: [FormsModule],
    templateUrl: './app.html',
    styleUrl: './app.scss'
})
export class App {
    name = '';
    response = '';

    constructor(private icpService: IcpService) { }

    async sendGreeting() {
        this.response = await this.icpService.greet(this.name);
    }
}
