import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserDataService } from '../services/user-data.service';

@Component({
  selector: 'app-user-data',
  imports: [CommonModule, FormsModule],
  templateUrl: './user-data.component.html',
  styleUrl: './user-data.component.scss'
})
export class UserDataComponent implements OnInit {
  userData: any = {};
  userDataList: any[] = [];
 trackByUserId(index: number, user: any): number {
    return user.id;
  }
 
  constructor(private userDataService: UserDataService) {}

  ngOnInit(): void {
    this.userDataService.getUserData().subscribe({
      next: (res: any[]) => {
        this.userDataList = res;
        console.log("User Data:", this.userDataList);
      },
      error: (err) => {
        console.error('Error loading user data', err);
      }
    });
  }

  searchByName(): void{
    console.log("seraching...........")
  }
}
