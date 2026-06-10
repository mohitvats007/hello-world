import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive',
  templateUrl: './reactive.component.html',
  styleUrls: ['./reactive.component.css']
})
export class ReactiveComponent implements OnInit {
myForm:FormGroup;
patt="[a-zA-Z]{4,30}";
  constructor( private fb:FormBuilder) {

    this.myForm=this.fb.group({

      'name': ['', [Validators.required, Validators.pattern(this.patt)]],
      'email': ['', Validators.required]
    })
   }

  ngOnInit() {
  }

}
