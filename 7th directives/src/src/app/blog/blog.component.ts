import { Component, OnInit } from '@angular/core';
import { NewsserService } from '../newsser.service';

@Component({
  selector: 'app-blog',
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.css']
})
export class BlogComponent implements OnInit {
fData;
fNewsData;
date=Date.now();
  constructor(private ser:NewsserService) { }

  ngOnInit() {

    this.ser.getLatestNews()
    .subscribe(res=>{
      console.log(res);
      this.fData=res;
      this.fNewsData=this.fData.articles

    })
  }

}
