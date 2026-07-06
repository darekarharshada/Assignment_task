import { Component } from '@angular/core';
import { TitleCasePipe } from '../../pipes/title-case.pipe';

@Component({
  selector: 'app-custom-pipe',
   standalone: true,
  imports: [TitleCasePipe],
  templateUrl: './custom-pipe.component.html',
  styleUrl: './custom-pipe.component.scss'
})
export class CustomPipeComponent {
title = 'angular interview preparation';
numbers = [10, 20, 30, 40];
}
