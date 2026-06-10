import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'demoapp';
  name="Sudhir Tripathi Akul";

  value:boolean=false;

  emp=['akul', 'sumit', 'sudhir'];

  emps=[
    { "name":"akul", "city":"delhi", "des":"developer"},
    { "name":"akul", "city":"delhi", "des":"developer"},
    { "name":"akul", "city":"delhi", "des":"developer"},
    { "name":"akul", "city":"delhi", "des":"developer"},
    { "name":"akul", "city":"delhi", "des":"developer"},
  ]  
}
