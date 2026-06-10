import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { BlogComponent } from './blog/blog.component';
import { ContactComponent } from './contact/contact.component';
import { RouterModule, Routes } from '@angular/router';
import { MenComponent } from './men/men.component';
import { MernComponent } from './mern/mern.component';
import { MevnComponent } from './mevn/mevn.component';
import { NewsserService } from './newsser.service';
import { HttpClientModule } from '@angular/common/http';
import { SquarePipe } from './square.pipe';
import { LimitPipe } from './limit.pipe';
import { StrDirective } from './str.directive';
import { AttrDirective } from './attr.directive';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ReactiveComponent } from './reactive/reactive.component';

const routes:Routes=[
  {path:'', component:HomeComponent},
  { path:'about', component:AboutComponent,
   children:[
     { path:'', redirectTo:'mean', pathMatch:'full'},
     { path:'mean', component:MenComponent},
     { path:'mern', component: MernComponent},
     { path:'mevn', component:MevnComponent}
   ]},
  { path:'blog', component:BlogComponent},
  { path:'contact', component: ContactComponent},
  { path:'react', component:ReactiveComponent}
]

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    HomeComponent,
    AboutComponent,
    BlogComponent,
    ContactComponent,
    MenComponent,
    MernComponent,
    MevnComponent,
    SquarePipe,
    LimitPipe,
    StrDirective,
    AttrDirective,
    ReactiveComponent
  ],
  imports: [
    BrowserModule,
    RouterModule.forRoot(routes),
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [NewsserService],
  bootstrap: [AppComponent]
})
export class AppModule { }
